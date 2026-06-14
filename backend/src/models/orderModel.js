const db = require('../config/db');

const Order = {
  create: async (serviceId, buyerId, sellerId) => {
    const query = `
      INSERT INTO orders (service_id, buyer_id, seller_id, status)
      VALUES ($1, $2, $3, 'PENDING')
      RETURNING *
    `;
    const values = [serviceId, buyerId, sellerId];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  findBySeller: async (sellerId) => {
    const query = `
      SELECT o.*, s.title as service_title, u.name as buyer_name
      FROM orders o
      JOIN services s ON o.service_id = s.id
      JOIN users u ON o.buyer_id = u.id
      WHERE o.seller_id = $1
      ORDER BY o.created_at DESC
    `;
    const { rows } = await db.query(query, [sellerId]);
    return rows;
  },

  findByBuyer: async (buyerId) => {
    const query = `
      SELECT o.*, s.title as service_title, u.name as seller_name
      FROM orders o
      JOIN services s ON o.service_id = s.id
      JOIN users u ON o.seller_id = u.id
      WHERE o.buyer_id = $1
      ORDER BY o.created_at DESC
    `;
    const { rows } = await db.query(query, [buyerId]);
    return rows;
  },

  updateStatus: async (orderId, status) => {
    const query = `
      UPDATE orders 
      SET status = $1 
      WHERE id = $2
      RETURNING *
    `;
    const { rows } = await db.query(query, [status, orderId]);
    return rows[0];
  },

  getSellerEarnings: async (sellerId) => {
    const query = `
      SELECT 
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' THEN s.price ELSE 0 END), 0) as total_earnings,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' AND o.created_at >= date_trunc('month', CURRENT_DATE) THEN s.price ELSE 0 END), 0) as this_month,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' AND o.created_at >= date_trunc('month', CURRENT_DATE) - INTERVAL '1 month' AND o.created_at < date_trunc('month', CURRENT_DATE) THEN s.price ELSE 0 END), 0) as last_month,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' AND o.created_at >= CURRENT_DATE - INTERVAL '7 days' THEN s.price ELSE 0 END), 0) as this_week,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' AND o.created_at::date = CURRENT_DATE THEN s.price ELSE 0 END), 0) as today,
        COUNT(CASE WHEN o.status = 'COMPLETED' THEN 1 END) as completed_count,
        COUNT(CASE WHEN o.status = 'PENDING' THEN 1 END) as pending_count,
        COUNT(CASE WHEN o.status = 'IN_PROGRESS' THEN 1 END) as in_progress_count,
        COUNT(CASE WHEN o.status = 'CANCELLED' THEN 1 END) as cancelled_count,
        COUNT(*) as total_orders
      FROM orders o
      JOIN services s ON o.service_id = s.id
      WHERE o.seller_id = $1
    `;
    const { rows } = await db.query(query, [sellerId]);

    // Daily earnings for last 30 days
    const dailyQuery = `
      SELECT 
        d.day::date as date,
        to_char(d.day, 'DD Mon') as label,
        to_char(d.day, 'Dy') as day_name,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' THEN s.price ELSE 0 END), 0) as earnings,
        COUNT(CASE WHEN o.status = 'COMPLETED' THEN 1 END) as completed
      FROM generate_series(CURRENT_DATE - INTERVAL '29 days', CURRENT_DATE, '1 day') d(day)
      LEFT JOIN orders o ON o.created_at::date = d.day::date AND o.seller_id = $1
      LEFT JOIN services s ON o.service_id = s.id
      GROUP BY d.day
      ORDER BY d.day ASC
    `;
    const dailyResult = await db.query(dailyQuery, [sellerId]);

    // Monthly breakdown for the last 6 months
    const monthlyQuery = `
      SELECT 
        to_char(o.created_at, 'Mon YYYY') as month_label,
        to_char(o.created_at, 'Mon') as short_label,
        date_trunc('month', o.created_at) as month_start,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' THEN s.price ELSE 0 END), 0) as earnings,
        COUNT(CASE WHEN o.status = 'COMPLETED' THEN 1 END) as completed,
        COUNT(*) as total
      FROM orders o
      JOIN services s ON o.service_id = s.id
      WHERE o.seller_id = $1
        AND o.created_at >= CURRENT_DATE - INTERVAL '6 months'
      GROUP BY month_label, short_label, month_start
      ORDER BY month_start ASC
    `;
    const monthlyResult = await db.query(monthlyQuery, [sellerId]);

    // Top services by revenue
    const topServicesQuery = `
      SELECT 
        s.title,
        COALESCE(SUM(CASE WHEN o.status = 'COMPLETED' THEN s.price ELSE 0 END), 0) as revenue,
        COUNT(CASE WHEN o.status = 'COMPLETED' THEN 1 END) as orders_completed,
        COUNT(*) as total_orders
      FROM orders o
      JOIN services s ON o.service_id = s.id
      WHERE o.seller_id = $1
      GROUP BY s.title
      ORDER BY revenue DESC
      LIMIT 5
    `;
    const topServicesResult = await db.query(topServicesQuery, [sellerId]);

    // Recent completed orders
    const recentQuery = `
      SELECT o.created_at, s.title, s.price, u.name as buyer_name
      FROM orders o
      JOIN services s ON o.service_id = s.id
      JOIN users u ON o.buyer_id = u.id
      WHERE o.seller_id = $1 AND o.status = 'COMPLETED'
      ORDER BY o.created_at DESC
      LIMIT 10
    `;
    const recentResult = await db.query(recentQuery, [sellerId]);

    return {
      ...rows[0],
      daily: dailyResult.rows,
      monthly: monthlyResult.rows,
      top_services: topServicesResult.rows,
      recent_orders: recentResult.rows,
    };
  }
};

module.exports = Order;
