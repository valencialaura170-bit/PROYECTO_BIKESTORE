const jwt = require('jsonwebtoken');
const env = require('../config/env');
const pool = require('../config/db');
const AppError = require('../utils/AppError');

// Verifica el token JWT y que la cuenta siga activa (RF-29, RNF-04).
async function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw new AppError('Debe iniciar sesión', 401);

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new AppError('Sesión inválida o vencida', 401);
  }

  const [rows] = await pool.query(
    'SELECT id_usuario, nombre, email, rol, activo FROM usuarios WHERE id_usuario = ?',
    [payload.id]
  );
  const u = rows[0];
  if (!u || !u.activo) throw new AppError('Su cuenta no está disponible', 401);
  req.user = { id: u.id_usuario, nombre: u.nombre, email: u.email, rol: u.rol };
  next();
}

// Control de acceso por rol (RF-30).
const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.rol)) throw new AppError('No tiene permisos para esta acción', 403);
  next();
};

module.exports = { auth, requireRole };
