import { authApi } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'

export const authService = {

  async login(credentials) {
    const authStore = useAuthStore()
    const notify = useNotificationStore()
    
    try {
      // 1. Appel login pour obtenir le token
      const loginRes = await authApi.login(credentials)
      const { token, user: initialUser } = loginRes.data.data
      
      // 2. On stocke le token immédiatement
      // (L'intercepteur Axios le récupérera pour l'appel suivant)
      authStore.setAuth(token.token, initialUser)

      // 3. Appel à /me pour avoir les données fraîches/complètes
      // Utile si le retour du login est partiel
      const meRes = await authApi.getMe()
      authStore.setUser(meRes.data.data)
      
      notify.add('Connexion réussie !', 'success')
      
      return { success: true }
    } catch (error) {
      const msg = error.response?.data?.message || 'Identifiants invalides'
      notify.add(msg, 'error')
      return this.handleError(error)
    }
  },

  async register(credentials) {
    const notify = useNotificationStore()
    try {
      // 1. Appel login pour obtenir le token
      const loginRes = await authApi.register(credentials)
      const message = loginRes.data.message

      notify.add(message, 'success')
      return { success: true }
    } catch (error) {
      const msg = error.response?.data?.message || 'Données invalides'
      notify.add(msg, 'error')
      return this.handleError(error)
    }
  },

  async logout() {
    const authStore = useAuthStore()
    authStore.logout()
  },

  async initializeAuth() {
    const authStore = useAuthStore()
    
    // Si on a un token mais pas d'utilisateur, on appelle /me
    if (authStore.token && !authStore.user) {
      try {
        const response = await authApi.getMe()
        authStore.setUser(response.data.data) // On hydrate le store
      } catch (error) {
        authStore.logout() // Token invalide ou expiré
      }
    }
  },

  handleError(error) {
    const apiError = error.response?.data
    return {
      success: false,
      message: apiError?.message || 'Erreur de connexion',
      errors: apiError?.errors || null
    }
  }
}