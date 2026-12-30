import { pool } from "../../db.js";

const userSelect = `
  SELECT u.id, u.username, u.email, u.password, u.points, u.created_at, r.name AS role
  FROM users u
  JOIN roles r ON r.id = u.role_id
`;

export async function findByEmail(email) {
    const { rows } = await pool.query(`${userSelect} WHERE LOWER(u.email) = LOWER($1)`, [
        email,
    ]);
    return rows[0] ?? null;
}

export async function findById(id) {
    const { rows } = await pool.query(`${userSelect} WHERE u.id = $1`, [id]);
    return rows[0] ?? null;
}

export async function createUser({ username, email, passwordHash }) {
    try {
        const { rows } = await pool.query(
            `INSERT INTO users (username, role_id, email, password, theme_id)
             VALUES ($1, 2, $2, $3, 1)
             RETURNING id, username, email, points, created_at`,
            [username, email, passwordHash],
        );
        return { ...rows[0], role: "USER" };
    } catch (err) {
        if (err.code === "23505") return null;
        throw err;
    }
}

export async function getUsersDB() {
    const { rows } = await pool.query(`${userSelect} ORDER BY u.points DESC`);
    return rows;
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