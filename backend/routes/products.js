const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/', productCtrl.getAll);
router.get('/:id', productCtrl.getOne);

// Chỉ admin mới tạo/sửa/xoá
router.post('/', authenticateToken, requireAdmin, productCtrl.create);
router.put('/:id', authenticateToken, requireAdmin, productCtrl.update);
router.delete('/:id', authenticateToken, requireAdmin, productCtrl.remove);

module.exports = router;
