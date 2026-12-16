const express = require('express');
const cors = require('cors');
const path = require('path');
const env = require('./config/env');
const { notFound, errorHandler } = require('./middlewares/error');

const app = express();

app.use(cors({ origin: env.frontendUrl }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/health', (req, res) => res.json({ ok: true, app: 'Bike Store API' }));
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/categorias', require('./routes/categorias.routes'));
app.use('/api/productos', require('./routes/productos.routes'));
app.use('/api/carrito', require('./routes/carrito.routes'));
app.use('/api/pedidos', require('./routes/pedidos.routes'));
app.use('/api/usuarios', require('./routes/usuarios.routes'));
app.use('/api/dashboard', require('./routes/dashboard.routes'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
