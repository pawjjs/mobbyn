import express from "express";
import path from "node:path";
import cors from 'cors';
import { createServer } from 'http'
import { WebSocketServer, WebSocket } from "ws";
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
const wss = new WebSocketServer({ server: httpServer })

function broadcastToRoom(roomId, payload) {
    const msg = JSON.stringify(payload)

    wss.clients.forEach((client) => {
        if(client.readyState === WebSocket.OPEN && client.roomId === roomId){
            client.send(msg);
        }
    })
}

function broadcastToAll(payload){
    const msg = JSON.stringify(payload);

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
        }
    });
}


wss.on('connection', (ws) => {

    ws.on('message', (raw) => {
        let data;
        try{
            data = JSON.parse(raw.toString())
        } catch {
            return
        }


        // wejście do pokoju
        if(data.type === 'room:join'){
            const { roomId, userId, username } = data
            ws.userId = userId
            ws.roomId = roomId

            const { room, error } = joinRoom(roomId, { userId, username })

            if(error) {
                ws.send(JSON.stringify({ type: 'room:error', message: error }))
                return
            }

            broadcastToRoom(roomId, { type: 'room:state', room: serializeRoom(room) })
            broadcastToAll({ type: 'rooms:updated' })
        }

        //wyjście z pokoju
        if(data.type === 'room:leave'){
            const { roomId } = data;
            const updatedRoom = leaveRoom(roomId, ws.userId)
            ws.roomId = null

            if (updatedRoom) {
                broadcastToRoom(roomId, { type: 'room:state', room: serializeRoom(updatedRoom) });
            }
            broadcastToAll({ type: 'rooms:updated' });
        }

    })
})



httpServer.listen(PORT, () => {
    console.log('Server is running at port ', PORT)
})