const router = require('express').Router();
const c = require('../controllers/carrito.controller');
const { auth, requireRole } = require('../middlewares/auth');

router.use(auth, requireRole('cliente'));
router.get('/', c.get);
router.post('/items', c.add);
router.put('/items/:id', c.update);
router.delete('/items/:id', c.remove);
router.post('/items/eliminar', c.removeMany);

module.exports = router;
