import { pool } from '../db.js'

export async function getUsersDB() {
    const {rows} = await pool.query(`
       SELECT u.id, u.username, r.name AS role, u.email, u.created_at, u.points
       FROM users u
       JOIN roles r ON r.id = u.role_id
       ORDER BY u.username
    `);

    return rows
}