const Review = require('../models/reviewModel');

const createReview = async (reviewerId, reviewData) => {
    const { order_id, rating, comment } = reviewData;
    return await Review.create(order_id, reviewerId, rating, comment);
};

const getServiceReviews = async (serviceId) => {
    return await Review.getForService(serviceId);
};

const getSellerReviews = async (sellerId) => {
    return await Review.getForSeller(sellerId);
};

module.exports = {
    createReview,
    getServiceReviews,
    getSellerReviews
};
