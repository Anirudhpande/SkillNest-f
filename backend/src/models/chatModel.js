const db = require('../config/db');

const Chat = {
  createConversation: async (buyerId, sellerId, serviceId) => {
    const checkQuery = `
      SELECT * FROM conversations 
      WHERE buyer_id = $1 AND seller_id = $2 AND service_id IS NOT DISTINCT FROM $3
    `;
    const existing = await db.query(checkQuery, [buyerId, sellerId, serviceId || null]);
    if (existing.rows.length > 0) return existing.rows[0];

    const query = `
      INSERT INTO conversations (buyer_id, seller_id, service_id)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const { rows } = await db.query(query, [buyerId, sellerId, serviceId || null]);
    return rows[0];
  },

  createMessage: async (conversationId, senderId, messageText, messageType = 'TEXT') => {
    const query = `
      INSERT INTO messages (conversation_id, sender_id, message_text, message_type)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await db.query(query, [conversationId, senderId, messageText, messageType]);
    return rows[0];
  },

  getMessagesByConversation: async (conversationId) => {
    const query = `
      SELECT m.*, u.name as sender_name
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.conversation_id = $1
      ORDER BY m.created_at ASC
    `;
    const { rows } = await db.query(query, [conversationId]);
    return rows;
  },

  getUserConversations: async (userId) => {
    const query = `
      SELECT c.*,
        u_buyer.name as buyer_name,
        u_seller.name as seller_name,
        s.title as service_title,
        (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id AND m.sender_id != $1 AND m.is_read = false) as unread_count,
        (SELECT m2.message_text FROM messages m2 WHERE m2.conversation_id = c.id ORDER BY m2.created_at DESC LIMIT 1) as last_message,
        (SELECT m3.created_at FROM messages m3 WHERE m3.conversation_id = c.id ORDER BY m3.created_at DESC LIMIT 1) as last_message_at
      FROM conversations c
      JOIN users u_buyer ON c.buyer_id = u_buyer.id
      JOIN users u_seller ON c.seller_id = u_seller.id
      LEFT JOIN services s ON c.service_id = s.id
      WHERE c.buyer_id = $1 OR c.seller_id = $1
      ORDER BY last_message_at DESC NULLS LAST
    `;
    const { rows } = await db.query(query, [userId]);
    return rows;
  },

  getUnreadCount: async (userId) => {
    const query = `
      SELECT COUNT(*) as count
      FROM messages m
      JOIN conversations c ON m.conversation_id = c.id
      WHERE (c.buyer_id = $1 OR c.seller_id = $1) AND m.sender_id != $1 AND m.is_read = false
    `;
    const { rows } = await db.query(query, [userId]);
    return parseInt(rows[0].count) || 0;
  },

  markAsRead: async (conversationId, userId) => {
    const query = `
      UPDATE messages 
      SET is_read = true 
      WHERE conversation_id = $1 AND sender_id != $2
    `;
    await db.query(query, [conversationId, userId]);
  }
};

module.exports = Chat;
