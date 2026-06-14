const db = require('../config/db');

const Location = {
    updateUserLocation: async (userId, latitude, longitude) => {
        // Try upsert, fall back to manual check
        try {
            const query = `
                INSERT INTO user_locations (user_id, latitude, longitude)
                VALUES ($1, $2, $3)
                ON CONFLICT (user_id) 
                DO UPDATE SET latitude = $2, longitude = $3
                RETURNING *
            `;
            const { rows } = await db.query(query, [userId, latitude, longitude]);
            return rows[0];
        } catch (e) {
            // Fallback: check → update or insert
            const check = await db.query('SELECT id FROM user_locations WHERE user_id = $1', [userId]);
            if (check.rows.length > 0) {
                const { rows } = await db.query(
                    'UPDATE user_locations SET latitude = $2, longitude = $3 WHERE user_id = $1 RETURNING *',
                    [userId, latitude, longitude]
                );
                return rows[0];
            } else {
                const { rows } = await db.query(
                    'INSERT INTO user_locations (user_id, latitude, longitude) VALUES ($1, $2, $3) RETURNING *',
                    [userId, latitude, longitude]
                );
                return rows[0];
            }
        }
    },

    updateHomemakerLocation: async (userId, latitude, longitude, address) => {
        const query = `
      INSERT INTO homemaker_locations (user_id, latitude, longitude, address)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (user_id) 
      DO UPDATE SET latitude = $2, longitude = $3, address = $4
      RETURNING *
    `;
        const { rows } = await db.query(query, [userId, latitude, longitude, address]);
        return rows[0];
    },

    getHomemakerLocation: async (userId) => {
        const query = 'SELECT * FROM homemaker_locations WHERE user_id = $1';
        const { rows } = await db.query(query, [userId]);
        return rows[0];
    }
};

module.exports = Location;
