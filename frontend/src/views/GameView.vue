<template>
    
    <div class="flex space-x-1 flex-wrap">
       <div v-for="card in cards">
            <Card :s="card.s" :r="card.r"/>
        </div> 
    </div>

    <div>
        Tura: <span class="font-semibold">{{ turn }}</span>
    </div>

    

    <div v-for="player in players">
        <span class="font-semibold">{{ player.name }}</span>
        <div class="flex space-x-2">
            <div v-for="card in player.hand" >
                <Card :s="card.s" :r="card.r"/>
            </div>
        </div>
        <div class="flex space-x-2 mt-2">
            <button @click="skipTurn()" class="bg-blue-500 hover:bg-blue-400 transition-all px-2 py-1 rounded-md cursor-hover">Skip</button>
            <button class="bg-blue-500 hover:bg-blue-400 transition-all px-2 py-1 rounded-md cursor-hover">Wyrzuć</button>
        </div>
    </div>

</template>


<script setup>
import { ref, onMounted } from 'vue';
import Card from '@/components/Card.vue';
import { api } from '@/services/apiFetch';

const turn = ref([])
const players = ref([])
const cards = ref([])



async function loadTurn() {
    try {
        turn.value = await api('/board/turn')
    }catch(error){
        console.log(error)
    }
}

async function loadPlayers() {
    try {
        players.value = await api('/board/players')
    }catch(error){
        console.log(error)
    }
}

async function loadCards() {
    try {
        cards.value = await api('/board/cards')
    }catch(error){
        console.log(error)
    }
}

async function skipTurn(playerIndex) {
    
    const res = await api(`/board/turn/skip/${playerIndex}`, { method: 'POST' })
    console.log(res)
    
}

onMounted(() => {
    loadTurn()
    loadPlayers()
    loadCards()
})
</script>