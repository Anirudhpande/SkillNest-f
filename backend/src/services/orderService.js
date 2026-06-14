const Order = require('../models/orderModel');

const createOrder = async (serviceId, buyerId, sellerId) => {
    return await Order.create(serviceId, buyerId, sellerId);
};

const getSellerOrders = async (sellerId) => {
    return await Order.findBySeller(sellerId);
};

const updateOrderStatus = async (orderId, status) => {
    const validStatuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
        throw new Error('Invalid order status');
    }
    return await Order.updateStatus(orderId, status);
};

const getBuyerOrders = async (buyerId) => {
    return await Order.findByBuyer(buyerId);
};

const getSellerEarnings = async (sellerId) => {
    return await Order.getSellerEarnings(sellerId);
};

module.exports = {
    createOrder,
    getSellerOrders,
    getBuyerOrders,
    updateOrderStatus,
    getSellerEarnings
};
