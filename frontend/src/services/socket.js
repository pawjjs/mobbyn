import { getTempPlayer } from '@/tempPlayer'


let ws = null
const listeners = new Set()

export function connectWs() {
    if(ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)){
        return ws
    }

    ws = new WebSocket('ws://localhost:2137')

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data)
        listeners.forEach((fn) => fn(data))
    }

    return ws
}

export function sendWs(payload) {
    const socket = connectWs()
    const msg = JSON.stringify(payload)

    if (socket.readyState === WebSocket.OPEN) {
        socket.send(msg);
    } else {
        socket.addEventListener('open', () => socket.send(msg), { once: true });
    }
}

export function onWsMessage(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback); 
}


