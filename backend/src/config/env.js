require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT) || 4000,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'bikestore',
  },
  jwtSecret: process.env.JWT_SECRET || 'cambia_este_secreto',
  jwtExpires: process.env.JWT_EXPIRES || '8h',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  admin: {
    nombre: process.env.ADMIN_NAME || 'Administrador',
    email: (process.env.ADMIN_EMAIL || 'admin@bikestore.com').toLowerCase(),
    password: process.env.ADMIN_PASSWORD || 'Admin12345',
  },
};
