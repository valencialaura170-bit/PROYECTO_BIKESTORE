const router = require('express').Router();
const c = require('../controllers/productos.controller');
const { auth, requireRole } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/', c.list);                                                              // público
router.get('/admin/todos', auth, requireRole('admin'), c.listAdmin);                  // incluye inactivos
router.get('/:id', c.get);
router.post('/', auth, requireRole('admin'), upload.single('imagen'), c.create);
router.put('/:id', auth, requireRole('admin'), upload.single('imagen'), c.update);
router.patch('/:id/estado', auth, requireRole('admin'), c.setActive);

module.exports = router;
