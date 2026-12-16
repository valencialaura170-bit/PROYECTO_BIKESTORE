const s = require('../services/auth.service');

exports.register = async (req, res) => {
  const user = await s.registerUser(req.body);
  res.status(201).json({ ok: true, message: 'Registro exitoso', user });
};
exports.login = async (req, res) => res.json({ ok: true, ...(await s.loginUser(req.body)) });
exports.me = async (req, res) => res.json({ ok: true, user: req.user });
exports.forgot = async (req, res) => {
  const r = await s.forgotPassword(req.body);
  res.json({ ok: true, message: 'Se generó el enlace para restablecer la contraseña', ...r });
};
exports.reset = async (req, res) => {
  await s.resetPassword(req.body);
  res.json({ ok: true, message: 'Contraseña actualizada correctamente' });
};
