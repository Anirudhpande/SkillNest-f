const db = require('../config/db');

const Payment = {
  create: async (orderId, amount, method, transactionId) => {
    const query = `
      INSERT INTO payments (order_id, amount, payment_status, payment_method, transaction_id)
      VALUES ($1, $2, 'CREATED', $3, $4)
      RETURNING *
    `;
    const { rows } = await db.query(query, [orderId, amount, method, transactionId]);
    return rows[0];
  },

  updateStatus: async (paymentId, status) => {
    const query = `
      UPDATE payments 
      SET payment_status = $1 
      WHERE id = $2
      RETURNING *
    `;
    const { rows } = await db.query(query, [status, paymentId]);
    return rows[0];
  }
};

module.exports = Payment;
