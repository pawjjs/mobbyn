<template>
    <AuthLayout>
        <form class="flex w-full max-w-105 flex-col gap-5" @submit.prevent>
            <div>
                <h1 class="font-['OleoFont'] font-bold text-[40px] leading-[1.05] tracking-tight">Witaj przy stole</h1>
                <p class="mt-1.5 text-[#C3D1CB]">Zaloguj się, żeby wrócić do gry.</p>
            </div>

            <label class="flex flex-col gap-2 text-sm font-semibold">
                E-mail 
                <input v-model="login" placeholder="np. Przemo" class="h-13 w-full rounded-xl border border-[#3A4C46] bg-[#0B1512] px-4 text-base font-normal text-[#EDEAE2] placeholder:text-[#6F807A] focus:border-[#E2B04A] focus:ring-3 focus:ring-[#E2B04A]/25 focus:outline-none" />
            </label>

            <div class="flex flex-col gap-2">
                <div class="flex items-baseline justify-between">
                    <span class="text-sm font-semibold">Hasło</span>
                    <a href="#" class="text-[13px] font-semibold text-[#E2B04A]">Nie pamiętasz hasła?</a>
                </div>
                <div class="relative">
                    <input v-model="password" :type="showPassword ? 'text' : 'password'" class="h-13 w-full rounded-xl border border-[#3A4C46] bg-[#0B1512] px-4 pr-14 text-base text-[#EDEAE2] focus:border-[#E2B04A] focus:ring-3 focus:ring-[#E2B04A]/25 focus:outline-none" />
                    <button type="button" class="absolute right-1 top-1 flex size-11 cursor-pointer items-center justify-center text-[#C3D1CB]" @click="showPassword = !showPassword">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                            <circle cx="12" cy="12" r="3" />
                            <path v-if="showPassword" d="m1 1 22 22" />
                        </svg>
                    </button>
                </div>
            </div>

            

            <button type="submit" class="flex min-h-14 w-full font-semibold cursor-pointer items-center justify-center rounded-2xl bg-[#E2B04A] text-xl text-[#141008] shadow-[0_6px_0_#9C7424]">Zaloguj się </button>

            <div class="flex items-center gap-3 text-[13px] text-[#7F8C86]">
                <span class="h-px flex-1 bg-[#24322E]"></span>albo<span class="h-px flex-1 bg-[#24322E]"></span>
            </div>

            <RouterLink to="/" class="flex min-h-13 items-center justify-center rounded-2xl border border-[#3A4C46] font-semibold">
                Graj jako gość
            </RouterLink>
            <p class="-mt-3 text-center text-xs text-[#7F8C86]">Gość nie trafia do rankingu i nie dodaje znajomych.</p>

            <p class="text-center text-[#C3D1CB]">
                Nie masz konta? <RouterLink to="/register" class="font-bold text-[#E2B04A]">Załóż konto</RouterLink>
            </p>
        </form>
    </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import AuthLayout from '@/components/auth/AuthLayout.vue'

const login = ref('')
const password = ref('')
const showPassword = ref(false)
</script>
