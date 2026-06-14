const reviewService = require('../services/reviewService');

const createReview = async (req, res) => {
    try {
        const review = await reviewService.createReview(req.user.id, req.body);
        res.status(201).json({
            success: true,
            data: review
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getServiceReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getServiceReviews(req.params.service_id);
        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSellerReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getSellerReviews(req.params.seller_id);
        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createReview,
    getServiceReviews,
    getSellerReviews
};
