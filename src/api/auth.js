import axios from './client'

export const authApi = {
  login: (credentials) => axios.post('/auth/login', credentials),
  register: (data) => axios.post('/auth/register', data),
  getMe: () => axios.get('/@me'),
}
