const s = require('../services/carrito.service');

exports.get = async (req, res) => res.json({ ok: true, carrito: await s.getCart(req.user.id) });
exports.add = async (req, res) => res.status(201).json({ ok: true, carrito: await s.addItem(req.user.id, req.body) });
exports.update = async (req, res) => res.json({ ok: true, carrito: await s.updateItem(req.user.id, req.params.id, req.body) });
exports.remove = async (req, res) => res.json({ ok: true, carrito: await s.removeItems(req.user.id, [req.params.id]) });
exports.removeMany = async (req, res) => res.json({ ok: true, carrito: await s.removeItems(req.user.id, req.body.ids || []) });
