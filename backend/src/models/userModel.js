const db = require('../config/db');

const User = {
    create: async (name, phone, passwordHash, role, gender) => {
        const query = `
      INSERT INTO users (name, phone, password_hash, role, gender)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, phone, role, gender, created_at
    `;
        const values = [name, phone, passwordHash, role, gender];
        const { rows } = await db.query(query, values);
        return rows[0];
    },

    findByPhone: async (phone) => {
        const query = 'SELECT * FROM users WHERE phone = $1';
        const { rows } = await db.query(query, [phone]);
        return rows[0];
    },

    findAllSellers: async () => {
        const query = `
            SELECT 
                u.id, u.name, u.phone, u.gender, u.created_at,
                COALESCE(ul.latitude, hl.latitude) as seller_lat,
                COALESCE(ul.longitude, hl.longitude) as seller_lng,
                COALESCE(
                    json_agg(
                        DISTINCT jsonb_build_object(
                            'id', s.id,
                            'title', s.title,
                            'description', s.description,
                            'price', s.price,
                            'service_radius_km', s.service_radius_km
                        )
                    ) FILTER (WHERE s.id IS NOT NULL),
                    '[]'
                ) as services,
                COALESCE(ROUND(AVG(s.price), 2), 0) as avg_price,
                COALESCE(ROUND(AVG(r.rating), 1), 0) as avg_rating,
                COUNT(DISTINCT r.id) as review_count
            FROM users u
            LEFT JOIN services s ON u.id = s.seller_id
            LEFT JOIN orders o ON s.id = o.service_id
            LEFT JOIN reviews r ON o.id = r.order_id
            LEFT JOIN user_locations ul ON u.id = ul.user_id
            LEFT JOIN homemaker_locations hl ON u.id = hl.user_id
            WHERE u.role = 'SELLER'
            GROUP BY u.id, u.name, u.phone, u.gender, u.created_at, ul.latitude, ul.longitude, hl.latitude, hl.longitude
            ORDER BY avg_rating DESC, u.created_at DESC
        `;
        const { rows } = await db.query(query);
        return rows;
    },

    findAllSellersWithDistance: async (userLat, userLng) => {
        const query = `
            SELECT 
                u.id, u.name, u.phone, u.gender, u.created_at,
                COALESCE(ul.latitude, hl.latitude) as seller_lat,
                COALESCE(ul.longitude, hl.longitude) as seller_lng,
                COALESCE(
                    json_agg(
                        DISTINCT jsonb_build_object(
                            'id', s.id,
                            'title', s.title,
                            'description', s.description,
                            'price', s.price,
                            'service_radius_km', s.service_radius_km
                        )
                    ) FILTER (WHERE s.id IS NOT NULL),
                    '[]'
                ) as services,
                COALESCE(ROUND(AVG(s.price), 2), 0) as avg_price,
                COALESCE(ROUND(AVG(r.rating), 1), 0) as avg_rating,
                COUNT(DISTINCT r.id) as review_count,
                CASE 
                    WHEN COALESCE(ul.latitude, hl.latitude) IS NOT NULL 
                         AND COALESCE(ul.longitude, hl.longitude) IS NOT NULL THEN
                        ROUND(
                            (6371 * acos(
                                LEAST(1.0, GREATEST(-1.0,
                                    cos(radians($1)) * cos(radians(COALESCE(ul.latitude, hl.latitude))) *
                                    cos(radians(COALESCE(ul.longitude, hl.longitude)) - radians($2)) +
                                    sin(radians($1)) * sin(radians(COALESCE(ul.latitude, hl.latitude)))
                                ))
                            ))::numeric, 1
                        )
                    ELSE NULL
                END as distance_km
            FROM users u
            LEFT JOIN services s ON u.id = s.seller_id
            LEFT JOIN orders o ON s.id = o.service_id
            LEFT JOIN reviews r ON o.id = r.order_id
            LEFT JOIN user_locations ul ON u.id = ul.user_id
            LEFT JOIN homemaker_locations hl ON u.id = hl.user_id
            WHERE u.role = 'SELLER'
            GROUP BY u.id, u.name, u.phone, u.gender, u.created_at, ul.latitude, ul.longitude, hl.latitude, hl.longitude
            ORDER BY distance_km ASC NULLS LAST, avg_rating DESC
        `;
        const { rows } = await db.query(query, [userLat, userLng]);
        return rows;
    },

    findById: async (id) => {
        const query = 'SELECT id, name, phone, role, gender, created_at FROM users WHERE id = $1';
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }
};

module.exports = User;
