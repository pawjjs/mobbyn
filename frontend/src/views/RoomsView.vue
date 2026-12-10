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
                    <div>
                        <div class="text-base font-bold text-white">
                            Stół #{{ room.id }}
                        </div>
                        <div class="text-xs text-white/75">
                            @gospodarz: — {{ room.ownerName }}
                        </div>
                    </div>
                    <div>
                        <span class="px-3 py-1 text-xs font-bold rounded-sm bg-white text-black">STANDARD</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="flex flex-wrap gap-0.5 max-w-[150px]">
                            <svg v-for="n in room.maxPlayers" :key="n" class="w-[14px] h-[14px]" :class="n <= room.playersCount ? 'text-white' : 'text-white/30'" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="5" r="3"/><path d="M2 15c0-3.5 2.7-6 6-6s6 2.5 6 6z"/></svg>
                        </span>
                        <span class="text-sm font-bold text-white">{{ room.playersCount }}/{{ room.maxPlayers }}</span>
                    </div>
                    <div class="text-sm text-white">x</div>
                    <div class="text-sm text-white">x</div>
                    <div class="justify-self-start px-2 py-1 rounded-sm bg-[#005a3a] text-xs font-bold text-white">Czeka · {{ room.maxPlayers - room.playersCount }} wolne</div>
                    <div class="flex justify-end">
                        <button @click="router.push(`/room/${room.id}`)" class="w-[110px] py-2.5 bg-[#e0ac45] text-black text-sm font-bold tracking-wider rounded-sm hover:brightness-110">DOŁĄCZ</button>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import { useRouter } from 'vue-router';
import { api } from '@/services/apiFetch';
import { socket, connectSocket } from '../services/socket'

const router = useRouter()
const rooms = ref([])
const maxPlayers = ref(2)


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
    socket.on('rooms:updated', fetchRooms)
})


</script>