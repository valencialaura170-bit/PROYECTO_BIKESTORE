const router = require('express').Router();
const c = require('../controllers/dashboard.controller');
const { auth, requireRole } = require('../middlewares/auth');

router.use(auth, requireRole('admin'));
router.get('/', c.get);
router.get('/exportar', c.exportar);

module.exports = router;
