import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // On initialise directement depuis le localStorage
    token: localStorage.getItem('auth_token') || null,
    user: null,
  }),

  getters: {
    // Retourne true si le token existe
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    // Stocker le token et l'utilisateur
    setAuth(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('auth_token', token)
    },

    // Nettoyer le store
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('auth_token')
    },
    
    // Mettre à jour l'utilisateur seul (utile pour le refresh)
    setUser(user) {
      this.user = user
    }
  }
})