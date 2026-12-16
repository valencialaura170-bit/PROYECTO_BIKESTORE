const pool = require('../config/db');
const AppError = require('../utils/AppError');

async function getOrCreateCart(userId) {
  const [rows] = await pool.query('SELECT id_carrito FROM carritos WHERE id_usuario = ?', [userId]);
  if (rows.length) return rows[0].id_carrito;
  const [r] = await pool.query('INSERT INTO carritos (id_usuario) VALUES (?)', [userId]);
  return r.insertId;
}

// RF-06 y RF-08: el carrito queda guardado en la base de datos y se recupera al iniciar sesión
async function getCart(userId) {
  const id = await getOrCreateCart(userId);
  const [items] = await pool.query(
    `SELECT ci.id_item, ci.id_producto, ci.cantidad, ci.talla, ci.color,
            p.nombre, p.precio, p.imagen, p.stock, p.activo,
            (ci.cantidad * p.precio) AS subtotal
     FROM carrito_items ci JOIN productos p ON p.id_producto = ci.id_producto
     WHERE ci.id_carrito = ? ORDER BY ci.id_item`,
    [id]
  );
  const total = items.reduce((s, i) => s + Number(i.subtotal), 0);
  return { id_carrito: id, items, total };
}

async function loadOwnItem(userId, idItem) {
  const [rows] = await pool.query(
    `SELECT ci.*, p.stock, p.activo FROM carrito_items ci
     JOIN carritos c ON c.id_carrito = ci.id_carrito
     JOIN productos p ON p.id_producto = ci.id_producto
     WHERE ci.id_item = ? AND c.id_usuario = ?`,
    [idItem, userId]
  );
  if (!rows.length) throw new AppError('El producto no está en su carrito', 404);
  return rows[0];
}

// RF-05
async function addItem(userId, { id_producto, cantidad = 1, talla = null, color = null }) {
  cantidad = Number(cantidad);
  if (!Number.isInteger(cantidad) || cantidad < 1) throw new AppError('La cantidad debe ser mayor que cero', 400);
  const [prod] = await pool.query('SELECT id_producto, stock, activo FROM productos WHERE id_producto = ?', [id_producto]);
  if (!prod.length || !prod[0].activo) throw new AppError('Producto no disponible', 404);
  const cartId = await getOrCreateCart(userId);
  const [ex] = await pool.query(
    'SELECT id_item, cantidad FROM carrito_items WHERE id_carrito = ? AND id_producto = ? AND talla <=> ? AND color <=> ?',
    [cartId, id_producto, talla, color]
  );
  const nueva = (ex[0] ? ex[0].cantidad : 0) + cantidad;
  if (nueva > prod[0].stock) throw new AppError('Unidades no disponibles en stock', 409);
  if (ex[0]) await pool.query('UPDATE carrito_items SET cantidad = ? WHERE id_item = ?', [nueva, ex[0].id_item]);
  else await pool.query(
    'INSERT INTO carrito_items (id_carrito, id_producto, cantidad, talla, color) VALUES (?, ?, ?, ?, ?)',
    [cartId, id_producto, cantidad, talla, color]
  );
  return getCart(userId);
}

// RF-07 y edición de talla/color
async function updateItem(userId, idItem, { cantidad, talla, color }) {
  const item = await loadOwnItem(userId, idItem);
  if (cantidad !== undefined) {
    cantidad = Number(cantidad);
    if (!Number.isInteger(cantidad) || cantidad < 1) throw new AppError('La cantidad debe ser mayor que cero', 400);
    if (cantidad > item.stock) throw new AppError('La cantidad solicitada supera las existencias', 409);
  } else cantidad = item.cantidad;
  await pool.query(
    'UPDATE carrito_items SET cantidad = ?, talla = ?, color = ? WHERE id_item = ?',
    [cantidad, talla !== undefined ? talla : item.talla, color !== undefined ? color : item.color, idItem]
  );
  return getCart(userId);
}

async function removeItems(userId, ids) {
  const cartId = await getOrCreateCart(userId);
  if (ids.length) {
    await pool.query(
      `DELETE FROM carrito_items WHERE id_carrito = ? AND id_item IN (${ids.map(() => '?').join(',')})`,
      [cartId, ...ids.map(Number)]
    );
  }
  return getCart(userId);
}

module.exports = { getCart, addItem, updateItem, removeItems };
