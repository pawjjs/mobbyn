import "dotenv/config";
import express from "express";
import path from "node:path";
import cors from 'cors';
import { fileURLToPath } from "node:url";

import indexRoutes from './src/routes/index.js'
import boardRoutes from './src/routes/board.js'
import boardApiRoutes from './src/routes/board.api.js';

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

app.use('/', indexRoutes)
app.use('/board', boardRoutes)
app.use('/api/board', boardApiRoutes);

app.listen(PORT, () => {
    console.log(`Server running at
    http://localhost:${PORT}`);
});