import * as roomsService from "../services/roomsService.js";

export async function listRooms(req, res) {
    res.json({ rooms: roomsService.listOpenRooms() });
}

export async function createRoom(req, res) {
    const room = await roomsService.createRoom({
        userId: req.user.id,
        maxPlayers: req.body?.maxPlayers,
    });
    res.status(201).json(room);
}

export function getRoom(req, res) {
    const room = roomsService.getRoom(req.params.roomId);
    if (!room) {
        return res.status(404).json({ error: "Stół nie istnieje" });
    }
    res.json(room);
}

export async function joinRoom(req, res) {
    const result = await roomsService.joinRoom(req.params.roomId, req.user.id);
    if (result.error) {
        return res.status(403).json({ error: result.error });
    }
    res.json(result.room);
}

export function leaveRoom(req, res) {
    const room = roomsService.leaveRoom(req.params.roomId, req.user.id);
    if (!room) {
        return res.status(204).send();
    }
    res.json(room);
}