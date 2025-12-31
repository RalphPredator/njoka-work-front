<template>
  <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
    <div class="container mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-3 group cursor-pointer">
        <div
          class="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-200 group-hover:rotate-6 transition-transform"
        >
          <span class="text-2xl font-black">N</span>
        </div>
        <span class="text-2xl font-black tracking-tighter text-slate-900"
          >Njoka<span class="text-rose-600">Work</span></span
        >
      </div>

      <div class="hidden lg:flex items-center gap-10">
        <a
          v-for="link in ['Solutions', 'Communauté', 'Tarifs', 'Documentation']"
          :key="link"
          href="#"
          class="text-sm font-bold text-slate-600 hover:text-rose-600 transition-colors"
        >
          {{ link }}
        </a>
      </div>

      <div class="flex items-center gap-4" v-if="auth.isAuthenticated">
        <router-link
          :to="{ name: 'home' }"
          class="hidden sm:block text-sm font-bold text-slate-700 hover:text-rose-600 transition-colors"
        >
          Dashboard
        </router-link>
      </div>
      <div class="flex items-center gap-4" v-else>
        <router-link
          :to="{ name: 'login' }"
          class="hidden sm:block text-sm font-bold text-slate-700 hover:text-rose-600 transition-colors"
        >
          Connexion
        </router-link>
        <button
          class="bg-rose-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-rose-700 hover:shadow-lg hover:shadow-rose-200 transition-all active:scale-95"
        >
          Essai gratuit
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>
