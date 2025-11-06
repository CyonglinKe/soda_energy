<template>
  <div class="login-page">
    <div class="containerAcc">
      <div class="titleAcc">
        <h1 class="alc mgt">登入會員</h1>
      </div>

      <form class="formAcc" @submit.prevent="handleLogin">
        <label for="account" class="mgt">會員帳號/郵件信箱</label>
        <input 
          type="text" 
          id="account" 
          v-model="form.usernameOrEmail" 
          placeholder="使用者帳號"
          required
        >

        <label for="password">密碼</label>
        <input 
          type="password" 
          id="password" 
          v-model="form.password" 
          placeholder="請輸入密碼"
          required
        >

        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>

        <p class="alc">
          <router-link to="/forgot-password" class="link">忘記密碼</router-link>
        </p>

        <button 
          type="submit" 
          class="btn btn-l send"
          :disabled="loading"
        >
          {{ loading ? '登入中...' : '登入' }}
        </button>

        <p class="alc">
          <router-link to="/register" class="link">註冊會員</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({
  usernameOrEmail: '',
  password: ''
})

const loading = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  // 驗證輸入
  if (!form.value.usernameOrEmail || !form.value.password) {
    errorMessage.value = '請填寫正確資訊'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const result = await authStore.login(
      form.value.usernameOrEmail,
      form.value.password
    )

    if (result.success) {
      const user = result.user
      
      // 智能導向邏輯（與原始版本一致）
      const userRole = user?.role || 'User'
      const redirectUrl = route.query.redirect || localStorage.getItem('redirectAfterLogin')

      if (redirectUrl) {
        // 如果有指定重定向頁面
        localStorage.removeItem('redirectAfterLogin')
        router.push(redirectUrl)
      } else if (userRole === 'Admin') {
        // 管理員：詢問是否前往後台
        if (confirm('現在將引導您前往管理者畫面')) {
          window.open('/dashboard', '_blank')
          router.push('/')
        } else {
          router.push('/')
        }
      } else {
        // 一般用戶：導向會員資料頁
        router.push('/member')
      }
    } else {
      // 登入失敗
      errorMessage.value = result.message || '登入失敗，請重試'
    }
  } catch (error) {
    // 處理錯誤
    if (error.response) {
      errorMessage.value = error.response.data?.message || '帳號或密碼錯誤，請重新輸入'
    } else if (error.request) {
      errorMessage.value = '無法連接到伺服器，請檢查網路連線或確認後端服務是否啟動'
    } else {
      errorMessage.value = '登入時發生錯誤：' + error.message
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: var(--light-yellow);
  display: flex;
  flex-direction: column;
}

.containerAcc {
  margin: auto;
  width: calc(300px + 300 * ((100vw - 480px) / 720));
  padding: 2rem 1rem;
  flex: 1;
}

.titleAcc {
  width: 100%;
}

.containerAcc h1 {
  font-size: 4em;
  font-weight: bold;
  margin-bottom: 20px;
  line-height: 1.1;
}

.containerAcc label {
  display: block;
  font-size: 24px;
  margin-bottom: 6px;
}

.containerAcc input {
  width: 92%;
  padding: 24px;
  border: 1px solid #ccc;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 24px;
  box-sizing: border-box;
}

.containerAcc input:focus {
  outline: none;
  border-color: var(--main-color);
}

.formAcc button {
  display: block;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
  font-size: 16px;
}

.alc {
  text-align: center;
}

.mgt {
  margin-top: 40px;
}

.link {
  color: #007bff;
  text-decoration: none;
  transition: color 0.3s;
}

.link:hover {
  color: #0056b3;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .containerAcc h1 {
    font-size: 2em;
  }

  .containerAcc label {
    font-size: 16px;
  }

  .containerAcc input {
    font-size: 16px;
    padding: 20px;
  }
}
</style>