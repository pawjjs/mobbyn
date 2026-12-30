import "./db.js";
import express from "express";
import path from "node:path";
import cors from 'cors';
import { fileURLToPath } from "node:url";

import indexRoutes from './src/routes/index.js'
import boardRoutes from './src/routes/board.js'
import boardApiRoutes from './src/routes/board.api.js';
import authRoutes from './src/routes/auth.js';
import loginRoutes from './src/routes/login.js';
import registerRoutes from './src/routes/register.js';
import usersRoutes from './src/routes/users.js'
import usersApiRoutes from './src/routes/users.api.js';
import roomsApiRoutes from './src/routes/rooms.api.js';
import roomsPageRoutes from './src/routes/rooms.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(
    cors({
        origin: 'http://localhost:5173'
    })
)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json())
const PORT = 2137;

app.use("/", indexRoutes);
app.use("/board", boardRoutes);
app.use("/api/board", boardApiRoutes);
app.use("/api/auth", authRoutes);
app.use("/login", loginRoutes);
app.use("/register", registerRoutes);
app.use("/users", usersRoutes);
app.use("/api/users", usersApiRoutes);
app.use("/api/rooms", roomsApiRoutes);
app.use("/rooms", roomsPageRoutes);

app.listen(PORT, () => {
    console.log(`Server running at
    http://localhost:${PORT}`);
});