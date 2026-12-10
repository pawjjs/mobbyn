import { Router } from 'express';
import { getTempUser } from '../middleware/tempUser.js';

import {
  createRoom,
  listOpenRooms,
  joinRoom,
  leaveRoom,
  findRoomBySocket,
  serializeRoom,
} from '../rooms.js';


const router = Router()

router.get('/', (req, res) => {
    res.json({ availableRooms: listOpenRooms() })
});

router.post('/', (req, res) => {
    const user = getTempUser(req)
    const maxPlayers = [2,3,4].includes(req.body.maxPlayers) ? req.body.maxPlayers : 2;

    const newRoom = createRoom({
        ownerId: user.id,
        ownerName: user.username,
        maxPlayers
    })

    res.status(201).json({ roomId: newRoom.id })
})

export default router;