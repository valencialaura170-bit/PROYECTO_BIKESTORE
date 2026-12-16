const s = require('../services/productos.service');
const img = (req) => (req.file ? `/uploads/${req.file.filename}` : null);

exports.list = async (req, res) => res.json({ ok: true, productos: await s.listProducts(req.query) });
exports.listAdmin = async (req, res) => res.json({ ok: true, productos: await s.listProducts({ ...req.query, admin: true }) });
exports.get = async (req, res) => res.json({ ok: true, producto: await s.getProduct(req.params.id) });
exports.create = async (req, res) => {
  const producto = await s.createProduct(req.body, img(req));
  res.status(201).json({ ok: true, message: 'Producto registrado correctamente', producto });
};
exports.update = async (req, res) => {
  const producto = await s.updateProduct(req.params.id, req.body, img(req));
  res.json({ ok: true, message: 'Producto actualizado correctamente', producto });
};
exports.setActive = async (req, res) => {
  const activo = req.body.activo === true || req.body.activo === 1 || req.body.activo === '1';
  const producto = await s.setProductActive(req.params.id, activo);
  res.json({ ok: true, message: activo ? 'Producto activado correctamente' : 'Producto inactivado correctamente', producto });
};
exports.categorias = async (req, res) => res.json({ ok: true, categorias: await s.listCategories() });
exports.crearCategoria = async (req, res) => {
  const categoria = await s.createCategory(req.body);
  res.status(201).json({ ok: true, message: 'Categoría registrada correctamente', categoria });
};
