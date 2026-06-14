const db = require('../config/db');

const Service = {
  create: async (sellerId, title, description, price, serviceRadiusKm = 5) => {
    const query = `
      INSERT INTO services (seller_id, title, description, price, service_radius_km)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [sellerId, title, description, price, serviceRadiusKm];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  findAll: async () => {
    const query = `
      SELECT s.*, u.name as seller_name 
      FROM services s
      JOIN users u ON s.seller_id = u.id
      ORDER BY s.created_at DESC
    `;
    const { rows } = await db.query(query);
    return rows;
  },

  findById: async (id) => {
    const query = `
      SELECT s.*, u.name as seller_name, u.phone as seller_phone
      FROM services s
      JOIN users u ON s.seller_id = u.id
      WHERE s.id = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }
};

module.exports = Service;
