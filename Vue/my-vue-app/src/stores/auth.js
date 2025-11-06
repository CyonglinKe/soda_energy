import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const useAuthStore = defineStore('auth', () => {
  // 狀態
  const token = ref(localStorage.getItem('token') || null)
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  // 計算屬性
  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'Admin')

  // Actions - 登入
  async function login(usernameOrEmail, password) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        usernameOrEmail,
        password
      })

      if (response.data.success) {
        token.value = response.data.token
        user.value = response.data.user
        
        // 保存到 localStorage
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
        
        // 設置 axios 預設 header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        
        // 顯示成功訊息
        alert(`${user.value.username} 恭喜登入成功！`)
        
        return { success: true, user: user.value }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, message: error.response?.data?.message || '登入失敗' }
    }
  }

  // 登出
  async function logout() {
    try {
      if (token.value) {
        await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
          headers: { Authorization: `Bearer ${token.value}` }
        })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // 清除狀態
      token.value = null
      user.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      delete axios.defaults.headers.common['Authorization']
    }
  }

  // 註冊
  async function register(userData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, userData)
      
      if (response.data.success) {
        token.value = response.data.token
        user.value = response.data.user
        
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
        
        return { success: true, user: user.value }
      }
    } catch (error) {
      return { success: false, message: error.response?.data?.message || '註冊失敗' }
    }
  }

  return {
    token,
    user,
    isLoggedIn,
    isAdmin,
    login,
    logout,
    register
  }
})