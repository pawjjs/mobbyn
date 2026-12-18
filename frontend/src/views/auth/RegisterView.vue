<template>
    <AuthLayout>
        <form class="flex w-full max-w-110 flex-col gap-4.5" @submit.prevent="register">
            <h1 class="font-['OleoFont'] font-bold text-[40px] leading-[1.05] tracking-tight">Załóż konto</h1>

            <label class="flex flex-col gap-2 text-sm font-semibold">
                Nick
                <input v-model="nick" placeholder="np. Przemo" class="h-13 w-full rounded-xl border border-[#3A4C46] bg-[#0B1512] px-4 text-base font-normal text-[#EDEAE2] placeholder:text-[#6F807A] focus:border-[#E2B04A] focus:ring-3 focus:ring-[#E2B04A]/25 focus:outline-none" />
            </label>

            <label class="flex flex-col gap-2 text-sm font-semibold">
                E-mail
                <input v-model="email" type="email" placeholder="ty@przyklad.pl" class="h-13 w-full rounded-xl border border-[#3A4C46] bg-[#0B1512] px-4 text-base font-normal text-[#EDEAE2] placeholder:text-[#6F807A] focus:border-[#E2B04A] focus:ring-3 focus:ring-[#E2B04A]/25 focus:outline-none" />
            </label>

            <div class="flex flex-col gap-2">
                <span class="text-sm font-semibold">Hasło</span>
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

            <div class="flex flex-col gap-2">
                <span class="text-sm font-semibold">Powtórz hasło</span>
                <div class="relative">
                    <input v-model="password2" :type="showPassword ? 'text' : 'password'" class="h-13 w-full rounded-xl border border-[#3A4C46] bg-[#0B1512] px-4 pr-14 text-base text-[#EDEAE2] focus:border-[#E2B04A] focus:ring-3 focus:ring-[#E2B04A]/25 focus:outline-none" />
                    <button type="button" class="absolute right-1 top-1 flex size-11 cursor-pointer items-center justify-center text-[#C3D1CB]" @click="showPassword = !showPassword">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                            <circle cx="12" cy="12" r="3" />
                            <path v-if="showPassword" d="m1 1 22 22" />
                        </svg>
                    </button>
                </div>
            </div>

            <p v-if="error" class="text-sm text-[#F08A7E]">{{ error }}</p>

            <button type="submit" class="flex min-h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-[#E2B04A] text-xl text-[#141008] shadow-[0_6px_0_#9C7424]">Załóż konto i graj</button>

            <p class="text-center text-[#C3D1CB]">
                Masz już konto? <RouterLink to="/login" class="font-bold text-[#E2B04A]">Zaloguj się</RouterLink>
            </p>
        </form>
    </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/components/auth/AuthLayout.vue'
import { api } from '@/services/apiFetch.js'

const router = useRouter()
const nick = ref('')
const email = ref('')
const password = ref('')
const password2 = ref('')
const showPassword = ref(false)
const error = ref('')

async function register() {
    error.value = ''
    try {
        const { accessToken } = await api('/auth/register', {
            method: 'POST',
            body: { username: nick.value, email: email.value, password: password.value },
        })
        localStorage.setItem('accessToken', accessToken)
        router.push('/')
    } catch (e) {
        error.value = e.message
    }
}
</script>
