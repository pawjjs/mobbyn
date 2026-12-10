<template>

    <div v-if="errorMsg">
        <p>{{ errorMsg }}</p>
        <button @click="router.push('/')">Wróć do lobby</button>
    </div>

    <div v-else-if="room">
        <h2>Pokój #{{ room.id }} ({{ room.players.length }}/{{ room.maxPlayers }})</h2>
        <ul>
        <li v-for="player in room.players" :key="player.userId">
            {{ player.username }}
            <span v-if="player.userId === room.ownerId">(Host)</span>
        </li>
        </ul>
        <button @click="leaveRoom">Wyjdź z pokoju</button>
    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { ref, onMounted, onUnmounted } from 'vue'
import { socket, connectSocket } from '../services/socket'

const route = useRoute()
const router = useRouter()
const roomId = route.params.roomId

const room = ref(null)
const errorMsg = ref('')



function onRoomState(state) {
  room.value = state;
}

function onRoomError(err) {
  errorMsg.value = err.message;
}

function leaveRoom() {
  socket.emit('room:leave', { roomId });
  router.push('/');
}



onMounted(() => {
  connectSocket({ userId: 1, username: 'cosik' });
  socket.on('room:state', onRoomState);
  socket.on('room:error', onRoomError);
  socket.emit('room:join', { roomId });
});

onUnmounted(() => {
  socket.off('room:state', onRoomState);
  socket.off('room:error', onRoomError);
});


</script>