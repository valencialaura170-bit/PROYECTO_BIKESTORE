const pool = require('../config/db');
const AppError = require('../utils/AppError');

function filters({ desde, hasta, categoria }) {
  const where = ["p.estado = 'pagado'"];
  const params = [];
  if (desde) { where.push('DATE(p.created_at) >= ?'); params.push(desde); }
  if (hasta) { where.push('DATE(p.created_at) <= ?'); params.push(hasta); }
  if (desde && hasta && desde > hasta) throw new AppError('El rango de fechas no es válido', 400);
  if (categoria) { where.push('pr.id_categoria = ?'); params.push(Number(categoria)); }
  return { where: where.join(' AND '), params };
}

// RF-21 a RF-25
async function getDashboard(q) {
  const { where, params } = filters(q);
  const base = `FROM pedidos p
                JOIN detalle_pedido d ON d.id_pedido = p.id_pedido
                JOIN productos pr ON pr.id_producto = d.id_producto
                WHERE ${where}`;
  const [[tot]] = await pool.query(
    `SELECT COALESCE(SUM(d.cantidad * d.precio_unitario), 0) AS ventas_totales,
            COUNT(DISTINCT p.id_pedido) AS cantidad_pedidos ${base}`,
    params
  );
  const [top] = await pool.query(
    `SELECT pr.id_producto, pr.nombre, SUM(d.cantidad) AS unidades,
            SUM(d.cantidad * d.precio_unitario) AS ventas ${base}
     GROUP BY pr.id_producto, pr.nombre ORDER BY unidades DESC LIMIT 5`,
    params
  );
  const [alertas] = await pool.query(
    'SELECT id_producto, nombre, stock FROM productos WHERE activo = 1 AND stock <= 5 ORDER BY stock ASC LIMIT 10'
  );
  return { ventas_totales: tot.ventas_totales, cantidad_pedidos: tot.cantidad_pedidos, mas_vendidos: top, alertas };
}

// RF-26: el informe se exporta en CSV (se abre directamente en Excel)
async function exportCsv(q) {
  const d = await getDashboard(q);
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = [
    'Informe de ventas - Bike Store',
    `Ventas totales;${d.ventas_totales}`,
    `Cantidad de pedidos;${d.cantidad_pedidos}`,
    '',
    'Producto;Unidades vendidas;Ventas',
    ...d.mas_vendidos.map((r) => `${esc(r.nombre)};${r.unidades};${r.ventas}`),
  ];
  return '\uFEFF' + lines.join('\r\n');
}

module.exports = { getDashboard, exportCsv };
