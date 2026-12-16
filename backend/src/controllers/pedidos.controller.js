const s = require('../services/pedidos.service');

exports.checkout = async (req, res) => {
  const r = await s.checkout(req.user.id, req.body);
  if (!r.aprobado) {
    return res.status(402).json({ ok: false, message: 'Transacción denegada. Intente con otro método de pago', ...r });
  }
  res.status(201).json({ ok: true, message: 'Pago procesado exitosamente', ...r });
};
exports.mine = async (req, res) => res.json({ ok: true, pedidos: await s.listMine(req.user.id) });
exports.get = async (req, res) => res.json({ ok: true, pedido: await s.getOrder(req.params.id, req.user) });
