import { pool } from '../../db.js'

export async function getUsersDB() {
    const {rows} = await pool.query(`
       SELECT u.id, u.username, r.name AS role, u.email, u.created_at, u.points
       FROM users u
       JOIN roles r ON r.id = u.role_id
       ORDER BY u.points DESC
    `);

    return rows
}

export async function changePointsDB(id, value) {
    const { rows } = await pool.query(
        `UPDATE users
         SET points = GREATEST(points + $1, 0)
         WHERE id = $2
         RETURNING id, username, points`,
        [value, id]
    );
    return rows[0];
}