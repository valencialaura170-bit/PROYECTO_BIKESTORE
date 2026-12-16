const router = require('express').Router();
const c = require('../controllers/productos.controller');
const { auth, requireRole } = require('../middlewares/auth');

router.get('/', c.categorias);
router.post('/', auth, requireRole('admin'), c.crearCategoria);

module.exports = router;
