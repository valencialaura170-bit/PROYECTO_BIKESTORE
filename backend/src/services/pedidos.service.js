const pool = require('../config/db');
const AppError = require('../utils/AppError');
const { onlyDigits } = require('../utils/validators');

function newOrderNumber() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `PED-${d}-${Math.floor(100000 + Math.random() * 900000)}`; // RF-10
}

// RF-09, RF-10, RF-11 y RF-12: resumen, número único, pago simulado y confirmación.
// Para simular un pago rechazado use un número de cuenta que termine en 0000.
async function checkout(userId, body) {
  const { direccion_envio, ciudad, telefono, metodo, numero, items } = body;
  if (![direccion_envio, ciudad, telefono, numero].every((v) => String(v || '').trim())) {
    throw new AppError('Complete todos los campos obligatorios de envío y pago', 400);
  }
  if (!['tarjeta', 'transferencia'].includes(metodo)) throw new AppError('Seleccione un método de pago válido', 400);
  if (!onlyDigits(telefono) || String(telefono).length < 7) throw new AppError('Ingrese un teléfono válido', 400);
  if (!onlyDigits(numero) || String(numero).length < 8) throw new AppError('Datos de pago no válidos', 400);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [[cart]] = await conn.query('SELECT id_carrito FROM carritos WHERE id_usuario = ?', [userId]);
    if (!cart) throw new AppError('Su carrito está vacío', 400);

    let sql = `SELECT ci.id_item, ci.id_producto, ci.cantidad, ci.talla, ci.color,
                      p.nombre, p.precio, p.stock, p.activo
               FROM carrito_items ci JOIN productos p ON p.id_producto = ci.id_producto
               WHERE ci.id_carrito = ?`;
    const params = [cart.id_carrito];
    if (Array.isArray(items) && items.length) {
      sql += ` AND ci.id_item IN (${items.map(() => '?').join(',')})`;
      params.push(...items.map(Number));
    }
    const [rows] = await conn.query(sql + ' FOR UPDATE', params);
    if (!rows.length) throw new AppError('Su carrito está vacío', 400);
    for (const r of rows) {
      if (!r.activo) throw new AppError(`El producto "${r.nombre}" ya no está disponible`, 409);
      if (r.cantidad > r.stock) throw new AppError(`Unidades no disponibles en stock para "${r.nombre}"`, 409);
    }

    const total = rows.reduce((s, r) => s + r.cantidad * r.precio, 0);
    const aprobado = !String(numero).endsWith('0000');
    const numero_pedido = newOrderNumber();

    const [ped] = await conn.query(
      `INSERT INTO pedidos (numero_pedido, id_usuario, estado, total, direccion_envio, ciudad, telefono)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [numero_pedido, userId, aprobado ? 'pagado' : 'cancelado', total, direccion_envio.trim(), ciudad.trim(), telefono]
    );
    for (const r of rows) {
      await conn.query(
        'INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario, talla, color) VALUES (?, ?, ?, ?, ?, ?)',
        [ped.insertId, r.id_producto, r.cantidad, r.precio, r.talla, r.color]
      );
    }
    await conn.query(
      'INSERT INTO pagos (id_pedido, metodo, ultimos_digitos, monto, estado, referencia) VALUES (?, ?, ?, ?, ?, ?)',
      [ped.insertId, metodo, String(numero).slice(-4), total, aprobado ? 'aprobado' : 'rechazado', `SIM-${Date.now()}`]
    );
    if (aprobado) {
      for (const r of rows) {
        await conn.query('UPDATE productos SET stock = stock - ? WHERE id_producto = ?', [r.cantidad, r.id_producto]);
      }
      await conn.query(
        `DELETE FROM carrito_items WHERE id_item IN (${rows.map(() => '?').join(',')})`,
        rows.map((r) => r.id_item)
      );
    }
    await conn.commit();
    return { aprobado, id_pedido: ped.insertId, numero_pedido, total };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}

async function listMine(userId) {
  const [rows] = await pool.query(
    'SELECT id_pedido, numero_pedido, estado, total, created_at FROM pedidos WHERE id_usuario = ? ORDER BY created_at DESC',
    [userId]
  );
  return rows;
}

async function getOrder(id, user) {
  const [rows] = await pool.query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido || (user.rol !== 'admin' && pedido.id_usuario !== user.id)) throw new AppError('Pedido no encontrado', 404);
  const [detalle] = await pool.query(
    `SELECT d.id_detalle, d.cantidad, d.precio_unitario, d.talla, d.color, p.nombre, p.imagen,
            (d.cantidad * d.precio_unitario) AS subtotal
     FROM detalle_pedido d JOIN productos p ON p.id_producto = d.id_producto WHERE d.id_pedido = ?`,
    [id]
  );
  const [pagos] = await pool.query(
    'SELECT metodo, ultimos_digitos, monto, estado, referencia, fecha_pago FROM pagos WHERE id_pedido = ?',
    [id]
  );
  return { ...pedido, detalle, pago: pagos[0] || null };
}

module.exports = { checkout, listMine, getOrder };
