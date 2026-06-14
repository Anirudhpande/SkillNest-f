const Payment = require('../models/paymentModel');
const Order = require('../models/orderModel');

const createPayment = async (paymentData) => {
    const { order_id, amount, payment_method, transaction_id } = paymentData;
    return await Payment.create(order_id, amount, payment_method, transaction_id);
};

const updatePaymentStatus = async (paymentId, status) => {
    const payment = await Payment.updateStatus(paymentId, status);

    // If payment is successful, move the order to COMPLETED
    if (status === 'COMPLETED' && payment && payment.order_id) {
        await Order.updateStatus(payment.order_id, 'COMPLETED');
    }

    return payment;
};

module.exports = {
    createPayment,
    updatePaymentStatus
};
