import axios from 'axios'

// On crée l'instance de base
const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

/**
 * Intercepteur de REQUÊTE : Ajoute le token automatiquement
 */
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

/**
 * Intercepteur de RÉPONSE : Gère les erreurs globales (ex: 401)
 */
client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si l'API renvoie 401, on peut forcer la déconnexion
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('auth_token')
      // Optionnel : rediriger vers /login
      // window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default client
