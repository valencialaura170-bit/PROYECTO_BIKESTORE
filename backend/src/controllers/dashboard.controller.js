const s = require('../services/dashboard.service');

exports.get = async (req, res) => res.json({ ok: true, ...(await s.getDashboard(req.query)) });
exports.exportar = async (req, res) => {
  const csv = await s.exportCsv(req.query);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="informe_bikestore.csv"');
  res.send(csv);
};
