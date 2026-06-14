const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, reviewController.createReview);
router.get('/service/:service_id', reviewController.getServiceReviews);
router.get('/seller/:seller_id', reviewController.getSellerReviews);

module.exports = router;
