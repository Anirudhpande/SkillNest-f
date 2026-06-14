const paymentService = require('../services/paymentService');

const createPayment = async (req, res) => {
    try {
        const { order_id, amount, payment_method, transaction_id } = req.body;
        const payment = await paymentService.createPayment({ order_id, amount, payment_method, transaction_id });
        res.status(201).json({
            success: true,
            data: payment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const updatePaymentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const payment = await paymentService.updatePaymentStatus(req.params.id, status);
        res.status(200).json({
            success: true,
            data: payment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPayment,
    updatePaymentStatus
};
