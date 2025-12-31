<script setup>
import router from '@/router'
import { authService } from '@/services/authService'
import { ref } from 'vue'

const form = ref({
  full_name: '',
  username: '',
  email: '',
  password: '',
})

const handleRegister = async () => {
  const result = await authService.register(form.value)

  if (result.success) {
    // Ici, le store contient déjà le token ET l'utilisateur complet
    router.push({ name: 'home' })
  }
}
</script>

<template>
  <div class="bg-white flex flex-col lg:row">
    <div class="flex-1 flex items-center justify-center p-8 sm:p-16">
      <div class="max-w-md w-full">
        <div class="mb-10">
          <h1 class="text-3xl font-black text-slate-900 tracking-tight">Créer un compte</h1>
          <p class="text-slate-500 mt-2">Essayez gratuitement pendant 14 jours.</p>
        </div>
        <div class="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100">
          <form @submit.prevent="handleRegister" class="space-y-6">
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2">Email professionnel</label>
              <input v-model="form.email" type="email" placeholder="nom@entreprise.com"
                class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all" />
            </div>

            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2">Username</label>
              <input v-model="form.username" type="text" placeholder="xxxxxxx"
                class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all" />
            </div>

            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2">Full name</label>
              <input v-model="form.full_name" type="text" placeholder="xxxxxxx"
                class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all" />
            </div>

            <div>
              <div class="flex justify-between mb-2">
                <label class="text-sm font-bold text-slate-700">Mot de passe</label>
              </div>
              <input v-model="form.password" type="password" placeholder="••••••••"
                class="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-50 transition-all" />
            </div>

            <button
              class="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg hover:shadow-rose-200 active:scale-[0.98]">
              Créer un compte
            </button>
          </form>
          <p class="mt-8 text-center text-sm text-slate-500">
            Déjà inscrit ?
            <router-link :to="{ name: 'login' }" class="font-bold text-rose-600 hover:text-rose-700">Se
              connecter</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.input-field {}
</style>
