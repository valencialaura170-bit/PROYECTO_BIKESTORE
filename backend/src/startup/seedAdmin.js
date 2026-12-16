const bcrypt = require('bcrypt');
const pool = require('../config/db');
const env = require('../config/env');

// Crea el usuario administrador la primera vez que arranca el servidor.
module.exports = async function seedAdmin() {
  const [rows] = await pool.query('SELECT id_usuario FROM usuarios WHERE email = ?', [env.admin.email]);
  if (rows.length) return;
  const hash = await bcrypt.hash(env.admin.password, 10);
  await pool.query(
    "INSERT INTO usuarios (nombre, email, password, rol, activo) VALUES (?, ?, ?, 'admin', 1)",
    [env.admin.nombre, env.admin.email, hash]
  );
  console.log(`Administrador creado: ${env.admin.email}`);
};
