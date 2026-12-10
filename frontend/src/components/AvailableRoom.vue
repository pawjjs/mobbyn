<template>
    <div>
        <div class="text-base font-bold text-white">
            Stół #{{ props.room.id }}
        </div>
        <div class="text-xs text-white/75">
            @gospodarz: — {{ props.room.ownerName }}
        </div>
        </div>
        <div>
            <span class="px-3 py-1 text-xs font-bold rounded-sm bg-white text-black">STANDARD</span>
        </div>
        <div class="flex items-center gap-2">
            <span class="flex flex-wrap gap-0.5 max-w-[150px]">
                <svg v-for="n in props.room.maxPlayers" :key="n" class="w-[14px] h-[14px]" :class="n <= props.room.playersCount ? 'text-white' : 'text-white/30'" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="5" r="3"/><path d="M2 15c0-3.5 2.7-6 6-6s6 2.5 6 6z"/></svg>
            </span>
            <span class="text-sm font-bold text-white">{{ props.room.playersCount }}/{{ props.room.maxPlayers }}</span>
        </div>
        <div class="text-sm text-white">x</div>
        <div class="text-sm text-white">x</div>
        <div class="justify-self-start px-2 py-1 rounded-sm bg-[#005a3a] text-xs font-bold text-white">Czeka · {{ props.room.maxPlayers - props.room.playersCount }} wolne</div>
        <div class="flex justify-end">
        <button @click="$emit('joinRoom')" class="w-[110px] py-2.5 bg-[#e0ac45] text-black text-sm font-bold tracking-wider rounded-sm hover:brightness-110">DOŁĄCZ</button>
    </div>
</template>

<script setup>

import { defineProps, defineEmits } from 'vue';

defineEmits(['joinRoom'])

const props = defineProps({
    room: Object
})

</script>