<template>
    <div class="min-h-screen text-white p-10 font-sans w-full bg-gradient-to-br from-[#00573a] to-[#00c27a]">
        <div class="w-full">
            <div class="flex space-x-2 justify-between items-center">
                <div class="flex items-center justify-between mb-5 w-full">
                    <h1 class="text-4xl font-black uppercase tracking-tight">Dostępne pokoje</h1>
                    <div class="flex items-center gap-3">
                        <select v-model.number="maxPlayers" class="px-4 py-3 bg-[#005a3a] border border-white/40 text-white text-sm font-bold rounded-sm outline-none cursor-pointer hover:bg-[#00724a] transition-colors">
                            <option :value="2" class="text-black">2 graczy</option>
                            <option :value="3" class="text-black">3 graczy</option>
                            <option :value="4" class="text-black">4 graczy</option>
                        </select>
                        <button @click="createRoom" class="px-5 py-3 bg-blue-400 text-black text-sm font-bold tracking-wider rounded-sm hover:brightness-110">STWÓRZ </button>
                    </div>
                </div>
            </div>

            
            <div class="">
                <div class="grid grid-cols-[1.9fr_0.9fr_1.4fr_0.7fr_0.6fr_1.2fr_0.9fr] px-6 py-3 border-b border-white/30 text-xs font-bold tracking-widest text-white/80 uppercase">
                    <div>Stół</div><div>Tryb</div><div>Gracze</div><div>Talia</div><div>Ruch</div><div>Status</div><div></div>
                </div>

                
                <div v-for="room in (rooms && rooms.availableRooms) || []" :key="room.id" class="grid grid-cols-[1.9fr_0.9fr_1.4fr_0.7fr_0.6fr_1.2fr_0.9fr] items-center px-6 py-4 border-b border-white/20 hover:bg-white/10 transition-colors">
                    <AvailableRoom :room="room" @joinRoom="router.push(`/room/${room.id}`)"/>
                </div>
                
            </div>
        </div>
    </div>
</template>

<script setup>
import {ref, onMounted, onUnmounted} from 'vue'
import { useRouter } from 'vue-router';
import { api } from '@/services/apiFetch';
// import { socket, connectSocket } from '../services/socket'
import { connectWs, onWsMessage } from '../services/socket'
import AvailableRoom from '@/components/AvailableRoom.vue';

const router = useRouter()
const rooms = ref([])
const maxPlayers = ref(2)
let stopListening = null


const fetchRooms = async () => {
    rooms.value = await api('/rooms')
    console.log("rooms->", rooms.value)
}

const createRoom = async () => {
    const { roomId } = await api('/rooms', {
        method: 'POST',
        body: {maxPlayers: maxPlayers.value}
    })
    // const { roomId } = await res.json()
    console.log("utworzono pokoj o id: ", roomId)

    router.push(`/room/${roomId}`)
}

onMounted(() => {
    fetchRooms()
    connectWs()
    stopListening = onWsMessage((data) => {
        if (data.type === 'rooms:updated') {
            fetchRooms();
        }
    })
    // socket.on('rooms:updated', fetchRooms)
})

onUnmounted(() => {
    if (stopListening) stopListening();
})


</script>