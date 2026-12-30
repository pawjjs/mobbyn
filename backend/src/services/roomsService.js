import * as roomStore from "../rooms/roomStore.js";
import { findById } from "./usersService.js";

const MIN_PLAYERS = 2;
const DEFAULT_MAX_PLAYERS = 6;

function resolveMaxPlayers(maxPlayers) {
    return Math.max(MIN_PLAYERS, Math.floor(maxPlayers ?? DEFAULT_MAX_PLAYERS));
}

async function resolveUsername(userId) {
    const user = await findById(userId);
    return user?.username ?? `user-${userId}`;
}

export function listOpenRooms() {
    return roomStore.listOpenRooms().map((room) => ({
        id: room.id,
        ownerId: room.ownerId,
        playersCount: room.players.length,
        maxPlayers: room.maxPlayers,
        status: room.status,
    }));
}

export async function createRoom({ userId, maxPlayers }) {
    const username = await resolveUsername(userId);
    const room = roomStore.createRoom({
        ownerId: userId,
        maxPlayers: resolveMaxPlayers(maxPlayers),
    });
    roomStore.addPlayer(room, { userId, username });
    return roomStore.serializeRoom(room);
}

export function getRoom(roomId) {
    const room = roomStore.getRoom(roomId);
    if (!room) return null;
    return roomStore.serializeRoom(room);
}

export async function joinRoom(roomId, userId) {
    const room = roomStore.getRoom(roomId);
    if (!room) return { error: "Stół nie istnieje" };

    const username = await resolveUsername(userId);
    const result = roomStore.addPlayer(room, { userId, username });
    if (result.error) return { error: result.error };

    return { room: roomStore.serializeRoom(result.room) };
}

export function leaveRoom(roomId, userId) {
    const room = roomStore.removePlayer(roomId, userId);
    if (!room) return null;
    return roomStore.serializeRoom(room);
}

export function getMemberSeat(roomId, userId) {
    const room = roomStore.getRoom(roomId);
    if (!room) return null;
    const uid = String(userId);
    const player = room.players.find((p) => p.userId === uid);
    return player?.seat ?? null;
}

export function getRawRoom(roomId) {
    return roomStore.getRoom(roomId);
}