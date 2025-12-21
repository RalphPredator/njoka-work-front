<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)

const handleLogin = () => {
  console.log('Connexion de:', email.value)
}
</script>

<template>
  <div class="bg-slate-50 flex items-center justify-center p-6">
    <div class="max-w-md w-full">
      <div class="text-center mb-10">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-rose-600 rounded-2xl shadow-xl shadow-rose-200 mb-4 text-white text-3xl font-black"
        >
          N
        </div>
        <h1 class="text-3xl font-black text-slate-900 tracking-tight">Bon retour !</h1>
        <p class="text-slate-500 mt-2">Connectez-vous pour gérer votre entreprise.</p>
      </div>

      <div
        class="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100"
      >
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">Email professionnel</label>
            <input
              v-model="email"
              type="email"
              placeholder="nom@entreprise.com"
              class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all"
            />
          </div>

          <div>
            <div class="flex justify-between mb-2">
              <label class="text-sm font-bold text-slate-700">Mot de passe</label>
              <a href="#" class="text-xs font-bold text-rose-600 hover:underline">Oublié ?</a>
            </div>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all"
            />
          </div>

          <div class="flex items-center gap-3">
            <input
              v-model="rememberMe"
              type="checkbox"
              id="remember"
              class="w-5 h-5 accent-rose-600 rounded"
            />
            <label for="remember" class="text-sm text-slate-500 font-medium cursor-pointer"
              >Se souvenir de moi</label
            >
          </div>

          <button
            class="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg hover:shadow-rose-200 active:scale-[0.98]"
          >
            Se connecter
          </button>
        </form>

        <div class="mt-8 pt-8 border-t border-slate-50 text-center text-sm">
          <span class="text-slate-500">Pas encore de compte ?</span>
          <router-link
            :to="{ name: 'register' }"
            class="ml-2 font-bold text-rose-600 hover:text-rose-700"
            >Créer un compte</router-link
          >
        </div>
      </div>
    </div>
  </div>
</template>
