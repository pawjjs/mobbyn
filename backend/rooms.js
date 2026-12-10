import { randomUUID } from 'crypto';

const rooms = new Map()

export function createRoom({ ownerId, ownerName, maxPlayers = 2 }) {
  const id = randomUUID().slice(0, 6); 
  const room = {
    id,
    ownerId,
    ownerName,
    maxPlayers,
    status: 'waiting', // waiting / playing
    players: [],       
    createdAt: Date.now(),
  };
  rooms.set(id, room);
  return room;
}

export function listOpenRooms() {
  return Array.from(rooms.values())
    .filter((r) => r.status === 'waiting')
    .map((r) => ({
      id: r.id,
      ownerName: r.ownerName,
      playersCount: r.players.length,
      maxPlayers: r.maxPlayers,
    }));
}

export function joinRoom(roomId, { userId, username, socketId }) {
  const room = rooms.get(roomId);
  if (!room) return { error: 'Pokój nie istnieje' };

  // reconnect
  const existing = room.players.find((p) => p.userId === userId);
  if (existing) {
    existing.socketId = socketId;
    return { room };
  }

  if (room.status !== 'waiting') return { error: 'Nie możesz dołączyć do pokoju. Gra już trwa' };
  if (room.players.length >= room.maxPlayers) return { error: 'Nie możesz dołączyć do pokoju. Pokój jest pełny' };

  room.players.push({ userId, username, socketId, ready: false });
  return { room };
}

export function leaveRoom(roomId, userId) {
  const room = rooms.get(roomId);
  if (!room) return null;

  room.players = room.players.filter((p) => p.userId !== userId);

  
  if (room.players.length === 0) {
    rooms.delete(roomId);
    return null;
  }

  // przekazanie roli
  if (room.ownerId === userId) {
    room.ownerId = room.players[0].userId;
  }

  return room;
}

export function findRoomBySocket(socketId) {
  for (const room of rooms.values()) {
    const player = room.players.find((p) => p.socketId === socketId);
    if (player) return { room, player };
  }
  return null;
}

export function serializeRoom(room) {
  return {
    id: room.id,
    ownerId: room.ownerId,
    maxPlayers: room.maxPlayers,
    status: room.status,
    players: room.players.map(({ userId, username, ready }) => ({
      userId,
      username,
      ready,
    })),
  };
}