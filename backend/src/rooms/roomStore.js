import { randomUUID } from "node:crypto";

const rooms = new Map();

const OPEN_STATUSES = new Set(["waiting"]);

function newRoomId() {
    return randomUUID().slice(0, 6)
}

export function normalizeRoomId(roomId) {
    return String(roomId ?? "").trim().toUpperCase();
}

export function createRoom({ ownerId, maxPlayers }) {
    const id = normalizeRoomId(newRoomId());
    const room = {
        id,
        ownerId: String(ownerId),
        maxPlayers,
        status: "waiting",
        players: [],
        createdAt: Date.now(),
    };
    rooms.set(id, room);
    return room;
}

export function getRoom(roomId) {
    const id = normalizeRoomId(roomId);
    if (!id) return null;
    return rooms.get(id) ?? null;
}

export function listOpenRooms() {
    return Array.from(rooms.values()).filter((r) => OPEN_STATUSES.has(r.status));
}

export function deleteRoom(roomId) {
    const id = normalizeRoomId(roomId);
    if (id) rooms.delete(id);
}

export function addPlayer(room, { userId, username }) {
    const uid = String(userId);
    const existing = room.players.find((p) => p.userId === uid);
    if (existing) {
        existing.username = username;
        return { room, player: existing };
    }

    if (room.status !== "waiting") {
        return { error: "Nie możesz dołączyć - gra już trwa" };
    }
    if (room.players.length >= room.maxPlayers) {
        return { error: "Stół jest pełny" };
    }

    const player = {
        userId: uid,
        username,
        ready: false,
        seat: room.players.length,
    };
    room.players.push(player);
    return { room, player };
}

export function removePlayer(roomId, userId) {
    const room = getRoom(roomId);
    if (!room) return null;

    const uid = String(userId);
    room.players = room.players.filter((p) => p.userId !== uid);
    room.players.forEach((p, index) => {
        p.seat = index;
    });

    if (room.players.length === 0) {
        deleteRoom(room.id);
        return null;
    }

    if (room.ownerId === uid) {
        room.ownerId = room.players[0].userId;
    }

    return room;
}

export function setRoomStatus(room, status) {
    room.status = status;
}

export function serializeRoom(room) {
    return {
        id: room.id,
        ownerId: room.ownerId,
        maxPlayers: room.maxPlayers,
        status: room.status,
        players: room.players.map(({ userId, username, ready, seat }) => ({
            userId,
            username,
            ready,
            seat,
        })),
        createdAt: room.createdAt,
    };
}

export function _clearRoomsForTests() {
    rooms.clear();
}