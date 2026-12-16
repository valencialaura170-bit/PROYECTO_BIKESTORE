const notFound = (req, res) => res.status(404).json({ ok: false, message: 'Ruta no encontrada' });

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Error interno del servidor';
  if (err.code === 'ER_DUP_ENTRY') { status = 409; message = 'El registro ya existe'; }
  if (err.name === 'MulterError') { status = 400; message = 'No fue posible cargar la imagen'; }
  if (status >= 500) { console.error(err); message = 'Servicio no disponible temporalmente'; }
  res.status(status).json({ ok: false, message });
};

module.exports = { notFound, errorHandler };
