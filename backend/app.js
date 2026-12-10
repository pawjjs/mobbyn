import express from "express";
import path from "node:path";
import cors from 'cors';
import { createServer } from 'http'
import { Server } from 'socket.io';
import { fileURLToPath } from "node:url";

import indexRoutes from './routes/index.js'
import boardRoutes from './routes/board.js'
import boardApiRoutes from './routes/board.api.js';
import roomApiRoutes from './routes/room.api.js'

import {
  createRoom,
  listOpenRooms,
  joinRoom,
  leaveRoom,
  findRoomBySocket,
  serializeRoom,
} from './rooms.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 2137;



app.use(
    cors({
        origin: 'http://localhost:5173'
    })
)

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json())


app.use('/', indexRoutes)
app.use('/board', boardRoutes)
app.use('/api/board', boardApiRoutes);
app.use('/api/rooms', roomApiRoutes);


const httpServer = createServer(app)
const io = new Server(httpServer, {
    cors: { origin: 'http://localhost:5173' },
})


io.on('connection', (socket) => {
    const userId = socket.handshake.auth?.userId || `anon_${socket.id}`;
    const username = socket.handshake.auth?.username || 'Gość';

    console.log('socket connected', socket.id)

    socket.on('room:join', ({ roomId }) => {
        const { room, error } = joinRoom(roomId, {
            userId,
            username,
            socketId: socket.id,
        });

        if (error) {
            return socket.emit('room:error', { message: error });
        }

        socket.join(roomId);
        io.to(roomId).emit('room:state', serializeRoom(room));
        io.emit('rooms:updated')
    });

    socket.on('room:leave', ({ roomId }) => {
        socket.leave(roomId);
        const updatedRoom = leaveRoom(roomId, userId);
        if (updatedRoom) {
            io.to(roomId).emit('room:state', serializeRoom(updatedRoom));
        }
        io.emit('rooms:updated')
    });

    socket.on('disconnect', () => {
        // const found = findRoomBySocket(socket.id);
        // if (!found) return;
        // const updatedRoom = leaveRoom(found.room.id, userId);
        // if (updatedRoom) {
        // io.to(found.room.id).emit('room:state', serializeRoom(updatedRoom));
        // }
        // io.emit('rooms:updated')
    });
})


httpServer.listen(PORT, () => {
    console.log('Server is running at port ', PORT)
})