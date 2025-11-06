<template>
  <div class="register-page">
    <div class="containerAcc">
      <div class="titleAcc">
        <h1 class="alc mgt">註冊個人資料</h1>
      </div>

      <div v-if="message" :class="['message-container', messageType]">
        {{ message }}
      </div>

      <form class="formAcc" @submit.prevent="handleRegister">
        <label for="userName">使用者名稱</label>
        <input 
          type="text" 
          id="userName" 
          v-model="form.username"
          placeholder="test"
          required
        >

        <label for="email">電子郵箱</label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email"
          placeholder="abc123@gmail.com"
          required
        >

        <label for="password">密碼</label>
        <input 
          type="password" 
          id="password" 
          v-model="form.password"
          placeholder="至少 6 個字符"
          required
        >

        <button 
          type="submit" 
          class="btn btn-l alc"
          :disabled="loading"
        >
          {{ loading ? '註冊中...' : '註冊' }}
        </button>

        <p class="alc">
          <router-link to="/login" class="link">已有帳號？立即登入</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  username: '',
  email: '',
  password: ''
})

const loading = ref(false)
const message = ref('')
const messageType = ref('error')

// 顯示訊息
function showMessage(msg, type = 'error') {
  message.value = msg
  messageType.value = type
  
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

// 註冊處理
async function handleRegister() {
  const { username, email, password } = form.value

  // 驗證輸入
  if (!username || !email || !password) {
    showMessage('請輸入完整內容')
    return
  }

  // 驗證 Email 格式
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email)) {
    showMessage('Email 格式不正確')
    return
  }

  // 驗證密碼長度
  if (password.length < 6) {
    showMessage('密碼至少需要 6 個字符')
    return
  }

  loading.value = true

  try {
    const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/Auth/register`, {
      Username: username,
      Email: email,
      Password: password
    })

    if (response.data.success) {
      showMessage(response.data.message, 'success')
      
      // 清空表單
      form.value = { username: '', email: '', password: '' }
      
      // 3 秒後跳轉到登入頁面
      setTimeout(() => {
        router.push('/login')
      }, 3000)
    }
  } catch (error) {
    console.error('註冊錯誤:', error)
    
    if (error.response) {
      const { status, data } = error.response
      
      if (status === 400) {
        // 處理驗證錯誤
        const errors = data
        let messages = []
        
        for (const key in errors) {
          if (Array.isArray(errors[key])) {
            messages.push(...errors[key])
          } else {
            messages.push(errors[key])
          }
        }
        
        showMessage(messages.join('\n'))
      } else if (status === 409) {
        // 用戶名或郵箱已存在
        showMessage(data.message || '使用者名稱或電子郵件已被使用')
      } else {
        showMessage('註冊失敗，請稍後再試')
      }
    } else {
      showMessage('無法連線到伺服器')
    }
  } finally {
    loading.value = false
  }
}

// 檢查是否已登入
onMounted(() => {
  if (authStore.isLoggedIn) {
    router.push('/')
  }
})
</script>

<style scoped>
.register-page {
  background: var(--light-yellow);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.containerAcc {
  margin: auto;
  width: calc(300px + (300) * ((100vw - 480px) / (1200 - 480)));
  /* 在 480px 寬螢幕時寬度約為 300px
     在 1200px 寬螢幕時寬度約為 800px
     之間會平滑變化 */
  flex: 1;
  padding: 2rem 1rem;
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

.message-container {
  text-align: center;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 5px;
}

.message-container.error {
  color: red;
  background-color: rgba(255, 0, 0, 0.1);
}

.message-container.success {
  color: green;
  background-color: rgba(0, 255, 0, 0.1);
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
}

.formAcc button {
  display: block;
}

.alc {
  text-align: center;
}

.mgt {
  margin-top: 40px;
}

.link {
  color: var(--main-orange);
  text-decoration: underline;
  cursor: pointer;
}

.link:hover {
  color: #ff6b35;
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

