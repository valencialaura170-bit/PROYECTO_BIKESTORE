const router = require('express').Router();
const c = require('../controllers/pedidos.controller');
const { auth, requireRole } = require('../middlewares/auth');

router.post('/checkout', auth, requireRole('cliente'), c.checkout);
router.get('/mios', auth, c.mine);
router.get('/:id', auth, c.get);

module.exports = router;
