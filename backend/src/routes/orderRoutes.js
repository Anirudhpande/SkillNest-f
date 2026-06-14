const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, orderController.createOrder);
router.get('/seller', authMiddleware, roleMiddleware(['SELLER']), orderController.getSellerOrders);
router.get('/buyer', authMiddleware, orderController.getBuyerOrders);
router.get('/earnings', authMiddleware, roleMiddleware(['SELLER']), orderController.getSellerEarnings);
router.patch('/:id/status', authMiddleware, roleMiddleware(['SELLER']), orderController.updateOrderStatus);

module.exports = router;
