const db = require('../config/db');

const Review = {
  create: async (orderId, reviewerId, rating, comment) => {
    const query = `
      INSERT INTO reviews (order_id, reviewer_id, rating, comment)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await db.query(query, [orderId, reviewerId, rating, comment]);
    return rows[0];
  },

  getForService: async (serviceId) => {
    const query = `
      SELECT r.*, u.name as reviewer_name
      FROM reviews r
      JOIN orders o ON r.order_id = o.id
      JOIN users u ON r.reviewer_id = u.id
      WHERE o.service_id = $1
      ORDER BY r.created_at DESC
    `;
    const { rows } = await db.query(query, [serviceId]);
    return rows;
  },

  getForSeller: async (sellerId) => {
    const query = `
      SELECT r.*, u.name as reviewer_name, s.title as service_title
      FROM reviews r
      JOIN orders o ON r.order_id = o.id
      JOIN users u ON r.reviewer_id = u.id
      JOIN services s ON o.service_id = s.id
      WHERE o.seller_id = $1
      ORDER BY r.created_at DESC
    `;
    const { rows } = await db.query(query, [sellerId]);
    return rows;
  }
};

module.exports = Review;
