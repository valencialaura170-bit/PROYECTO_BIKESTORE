const pool = require('../config/db');
const AppError = require('../utils/AppError');

// RF-01 a RF-04 (público) y RF-20 (administrador, incluye inactivos)
async function listProducts({ categoria, orden, q, admin = false, estado }) {
  const where = [];
  const params = [];
  if (!admin) where.push('p.activo = 1');
  if (admin && (estado === '0' || estado === '1')) { where.push('p.activo = ?'); params.push(Number(estado)); }
  if (categoria) { where.push('p.id_categoria = ?'); params.push(Number(categoria)); }
  if (q) { where.push('(p.nombre LIKE ? OR p.descripcion LIKE ?)'); params.push(`%${q}%`, `%${q}%`); }
  let order = 'p.created_at DESC';
  if (orden === 'precio_asc') order = 'p.precio ASC';
  if (orden === 'precio_desc') order = 'p.precio DESC';
  const sql = `SELECT p.*, c.nombre AS categoria FROM productos p
               JOIN categorias c ON c.id_categoria = p.id_categoria
               ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order}`;
  const [rows] = await pool.query(sql, params);
  return rows;
}

async function getProduct(id, admin = false) {
  const [rows] = await pool.query(
    'SELECT p.*, c.nombre AS categoria FROM productos p JOIN categorias c ON c.id_categoria = p.id_categoria WHERE p.id_producto = ?',
    [id]
  );
  const p = rows[0];
  if (!p || (!admin && !p.activo)) throw new AppError('Producto no encontrado', 404);
  return p;
}

function validate(data) {
  const nombre = (data.nombre || '').trim();
  const precio = Number(data.precio);
  const stock = Number(data.stock);
  if (!nombre || !data.id_categoria) throw new AppError('Verifique los datos del producto', 400);
  if (!Number.isFinite(precio) || precio < 0) throw new AppError('Ingrese un precio válido mayor o igual a cero', 400);
  if (!Number.isInteger(stock) || stock < 0) throw new AppError('Ingrese existencias válidas mayores o iguales a cero', 400);
  return { nombre, precio, stock, descripcion: data.descripcion || null, id_categoria: Number(data.id_categoria) };
}

// RF-17
async function createProduct(data, imagen) {
  const v = validate(data);
  const [dup] = await pool.query('SELECT id_producto FROM productos WHERE LOWER(nombre) = LOWER(?)', [v.nombre]);
  if (dup.length) throw new AppError('El producto ya existe en el catálogo', 409);
  const [cat] = await pool.query('SELECT id_categoria FROM categorias WHERE id_categoria = ?', [v.id_categoria]);
  if (!cat.length) throw new AppError('La categoría no existe', 400);
  const [r] = await pool.query(
    'INSERT INTO productos (nombre, descripcion, precio, stock, imagen, id_categoria, activo) VALUES (?, ?, ?, ?, ?, ?, 1)',
    [v.nombre, v.descripcion, v.precio, v.stock, imagen || null, v.id_categoria]
  );
  return getProduct(r.insertId, true);
}

// RF-18
async function updateProduct(id, data, imagen) {
  const current = await getProduct(id, true);
  const v = validate({ ...current, ...data });
  const [dup] = await pool.query(
    'SELECT id_producto FROM productos WHERE LOWER(nombre) = LOWER(?) AND id_producto <> ?',
    [v.nombre, id]
  );
  if (dup.length) throw new AppError('El producto ya existe en el catálogo', 409);
  await pool.query(
    'UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=?, imagen=?, id_categoria=? WHERE id_producto=?',
    [v.nombre, v.descripcion, v.precio, v.stock, imagen || current.imagen, v.id_categoria, id]
  );
  return getProduct(id, true);
}

// RF-19: inactivar (no se elimina)
async function setProductActive(id, activo) {
  await getProduct(id, true);
  await pool.query('UPDATE productos SET activo = ? WHERE id_producto = ?', [activo ? 1 : 0, id]);
  return getProduct(id, true);
}

async function listCategories() {
  const [rows] = await pool.query('SELECT * FROM categorias ORDER BY id_categoria');
  return rows;
}

async function createCategory({ nombre, descripcion }) {
  nombre = (nombre || '').trim();
  if (!nombre) throw new AppError('Ingrese el nombre de la categoría', 400);
  const [dup] = await pool.query('SELECT id_categoria FROM categorias WHERE LOWER(nombre) = LOWER(?)', [nombre]);
  if (dup.length) throw new AppError('La categoría ya existe', 409);
  const [r] = await pool.query('INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion || null]);
  return { id_categoria: r.insertId, nombre, descripcion: descripcion || null };
}

module.exports = { createCategory, listProducts, getProduct, createProduct, updateProduct, setProductActive, listCategories };
