const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/orderController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// User đặt hàng
router.post('/', authenticateToken, orderCtrl.create);
// User xem đơn cá nhân
router.get('/my', authenticateToken, orderCtrl.getMyOrders);
// Admin xem tất cả đơn hàng
router.get('/', authenticateToken, requireAdmin, orderCtrl.getAll);

module.exports = router;
