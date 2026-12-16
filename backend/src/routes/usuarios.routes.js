const router = require('express').Router();
const c = require('../controllers/usuarios.controller');
const { auth, requireRole } = require('../middlewares/auth');

router.use(auth, requireRole('admin'));
router.get('/', c.list);
router.patch('/:id/rol', c.setRole);
router.patch('/:id/estado', c.setActive);

module.exports = router;
