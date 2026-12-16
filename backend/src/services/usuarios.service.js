const pool = require('../config/db');
const AppError = require('../utils/AppError');

// RF-27 y RF-31
async function listUsers(q) {
  const params = [];
  let sql = 'SELECT id_usuario, nombre, email, rol, activo, created_at FROM usuarios';
  if (q) { sql += ' WHERE nombre LIKE ? OR email LIKE ?'; params.push(`%${q}%`, `%${q}%`); }
  const [rows] = await pool.query(sql + ' ORDER BY created_at DESC', params);
  return rows;
}

async function getUser(id) {
  const [rows] = await pool.query('SELECT id_usuario, nombre, email, rol, activo FROM usuarios WHERE id_usuario = ?', [id]);
  if (!rows.length) throw new AppError('Usuario no encontrado', 404);
  return rows[0];
}

// RF-28
async function setRole(id, rol) {
  if (!['admin', 'cliente'].includes(rol)) throw new AppError('Rol no válido. Seleccione un rol existente', 400);
  await getUser(id);
  await pool.query('UPDATE usuarios SET rol = ? WHERE id_usuario = ?', [rol, id]);
  return getUser(id);
}

// RF-29
async function setActive(id, activo, currentUserId) {
  if (Number(id) === currentUserId && !activo) throw new AppError('No puede desactivar su propia cuenta', 400);
  await getUser(id);
  await pool.query('UPDATE usuarios SET activo = ? WHERE id_usuario = ?', [activo ? 1 : 0, id]);
  return getUser(id);
}

module.exports = { listUsers, setRole, setActive };
