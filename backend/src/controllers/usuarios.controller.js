const s = require('../services/usuarios.service');

exports.list = async (req, res) => res.json({ ok: true, usuarios: await s.listUsers(req.query.q) });
exports.setRole = async (req, res) => {
  const usuario = await s.setRole(req.params.id, req.body.rol);
  res.json({ ok: true, message: 'Rol actualizado correctamente', usuario });
};
exports.setActive = async (req, res) => {
  const activo = req.body.activo === true || req.body.activo === 1;
  const usuario = await s.setActive(req.params.id, activo, req.user.id);
  res.json({ ok: true, message: 'Estado de la cuenta actualizado', usuario });
};
