const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../config/db');
const env = require('../config/env');
const AppError = require('../utils/AppError');
const { isEmail, passwordOk } = require('../utils/validators');

const sha256 = (v) => crypto.createHash('sha256').update(v).digest('hex');
const publicUser = (u) => ({ id: u.id_usuario, nombre: u.nombre, email: u.email, rol: u.rol });

// RF-13 y RF-14: registro con validación del correo
async function registerUser({ nombre, email, password }) {
  nombre = (nombre || '').trim();
  email = (email || '').trim().toLowerCase();
  if (!nombre || !email || !password) throw new AppError('Complete todos los campos obligatorios', 400);
  if (!isEmail(email)) throw new AppError('Ingrese un correo electrónico válido', 400);
  if (!passwordOk(password)) {
    throw new AppError('La contraseña no cumple los requisitos de seguridad (mínimo 8 caracteres, una mayúscula y un número)', 400);
  }
  const [dup] = await pool.query('SELECT id_usuario FROM usuarios WHERE email = ?', [email]);
  if (dup.length) throw new AppError('Este correo ya se encuentra registrado', 409);

  const hash = await bcrypt.hash(password, 10); // RNF-05
  const [r] = await pool.query(
    "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, 'cliente')",
    [nombre, email, hash]
  );
  return { id: r.insertId, nombre, email, rol: 'cliente' };
}

// RF-15: inicio de sesión
async function loginUser({ email, password }) {
  email = (email || '').trim().toLowerCase();
  if (!email || !password) throw new AppError('Complete todos los campos obligatorios', 400);
  const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  const u = rows[0];
  if (!u || !(await bcrypt.compare(password, u.password))) {
    throw new AppError('Correo o contraseña incorrectos', 401);
  }
  if (!u.activo) throw new AppError('Su cuenta se encuentra desactivada', 403);
  const token = jwt.sign({ id: u.id_usuario, rol: u.rol }, env.jwtSecret, { expiresIn: env.jwtExpires });
  return { user: publicUser(u), token };
}

// RF-16: recuperar contraseña. Como el proyecto no envía correos, el enlace se devuelve y se muestra en consola.
async function forgotPassword({ email }) {
  email = (email || '').trim().toLowerCase();
  if (!isEmail(email)) throw new AppError('Ingrese un correo electrónico válido', 400);
  const [rows] = await pool.query('SELECT id_usuario FROM usuarios WHERE email = ? AND activo = 1', [email]);
  if (!rows.length) throw new AppError('No existe una cuenta asociada a este correo', 404);
  const token = crypto.randomBytes(32).toString('hex');
  await pool.query(
    'UPDATE usuarios SET reset_token = ?, reset_expira = DATE_ADD(NOW(), INTERVAL 30 MINUTE) WHERE id_usuario = ?',
    [sha256(token), rows[0].id_usuario]
  );
  const resetLink = `${env.frontendUrl}/restablecer/${token}`;
  console.log(`Enlace para restablecer la contraseña de ${email}: ${resetLink}`);
  return { resetLink };
}

async function resetPassword({ token, password }) {
  if (!passwordOk(password)) {
    throw new AppError('La contraseña no cumple los requisitos de seguridad (mínimo 8 caracteres, una mayúscula y un número)', 400);
  }
  const [rows] = await pool.query(
    'SELECT id_usuario FROM usuarios WHERE reset_token = ? AND reset_expira > NOW()',
    [sha256(token || '')]
  );
  if (!rows.length) throw new AppError('El enlace no es válido o ya venció', 400);
  const hash = await bcrypt.hash(password, 10);
  await pool.query(
    'UPDATE usuarios SET password = ?, reset_token = NULL, reset_expira = NULL WHERE id_usuario = ?',
    [hash, rows[0].id_usuario]
  );
}

module.exports = { registerUser, loginUser, forgotPassword, resetPassword };
