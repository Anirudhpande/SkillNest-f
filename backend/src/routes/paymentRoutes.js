const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, paymentController.createPayment);
router.patch('/:id/status', authMiddleware, paymentController.updatePaymentStatus);

module.exports = router;
