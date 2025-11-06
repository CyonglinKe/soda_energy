import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const authService = {
  async login(credentials) {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials)
    return response.data
  },

  async register(userData) {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, userData)
    return response.data
  },

  async logout(token) {
    const response = await axios.post(
      `${API_BASE_URL}/auth/logout`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
    return response.data
  },

  async getCurrentUser(token) {
    const response = await axios.get(
      `${API_BASE_URL}/user/me`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    return response.data
  }
}