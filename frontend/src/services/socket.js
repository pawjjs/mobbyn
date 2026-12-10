import { io } from 'socket.io-client'
import { getTempPlayer } from '@/tempPlayer'

export const socket = io('http://localhost:2137', {
    autoConnect: false
})

export function connectSocket() {
    const { userId, username } = getTempPlayer();
    socket.auth = { userId, username };

    if(!socket.connected){
        socket.connect()
    }
}