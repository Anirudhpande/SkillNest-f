const orderService = require('../services/orderService');

const createOrder = async (req, res) => {
    try {
        const { service_id, seller_id } = req.body;
        const order = await orderService.createOrder(service_id, req.user.id, seller_id);
        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getSellerOrders = async (req, res) => {
    try {
        const orders = await orderService.getSellerOrders(req.user.id);
        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await orderService.updateOrderStatus(req.params.id, status);
        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
const getBuyerOrders = async (req, res) => {
    try {
        const orders = await orderService.getBuyerOrders(req.user.id);
        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSellerEarnings = async (req, res) => {
    try {
        const earnings = await orderService.getSellerEarnings(req.user.id);
        res.status(200).json({
            success: true,
            data: earnings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createOrder,
    getSellerOrders,
    getBuyerOrders,
    updateOrderStatus,
    getSellerEarnings
};
