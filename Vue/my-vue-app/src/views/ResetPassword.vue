<template>
  <div class="reset-password-page">
    <div class="containerAcc">
      <div class="titleAcc">
        <h1 class="alc mgt">重設密碼</h1>
      </div>

      <div v-if="message" :class="['message-container', messageType]">
        {{ message }}
      </div>

      <form class="formAcc" @submit.prevent="handleResetPassword">
        <label for="newPassword">新密碼</label>
        <input 
          type="password" 
          id="newPassword" 
          v-model="form.newPassword"
          placeholder="輸入新密碼"
          required
        >

        <label for="confirmPassword">確認密碼</label>
        <input 
          type="password" 
          id="confirmPassword" 
          v-model="form.confirmPassword"
          placeholder="再次輸入新密碼"
          required
        >

        <button 
          type="submit" 
          class="btn btn-l send"
          :disabled="loading || !resetToken"
        >
          {{ loading ? '處理中...' : '送出' }}
        </button>

        <p v-if="!resetToken" class="alc error-text">
          無效的重設密碼連結
        </p>

        <p class="alc">
          <router-link to="/login" class="link">返回登入頁面</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const route = useRoute()

const form = ref({
  newPassword: '',
  confirmPassword: ''
})

const resetToken = ref('')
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

// 重設密碼
async function handleResetPassword() {
  const { newPassword, confirmPassword } = form.value

  // 驗證輸入
  if (!newPassword || !confirmPassword) {
    showMessage('請填寫所有欄位')
    return
  }

  // 驗證密碼長度
  if (newPassword.length < 6) {
    showMessage('密碼至少需要 6 個字符')
    return
  }

  // 驗證密碼一致
  if (newPassword !== confirmPassword) {
    showMessage('密碼與確認密碼不符')
    return
  }

  loading.value = true

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/Auth/reset-password`, 
      {
        token: resetToken.value,
        newPassword: newPassword,
        confirmPassword: confirmPassword
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )

    showMessage('密碼重設成功！', 'success')
    
    // 清空表單
    form.value = { newPassword: '', confirmPassword: '' }
    
    // 2 秒後跳轉到登入頁面
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (error) {
    console.error('重設密碼錯誤:', error)
    
    if (error.response?.data?.message) {
      showMessage(error.response.data.message)
    } else {
      showMessage('密碼重設失敗，請稍後再試')
    }
  } finally {
    loading.value = false
  }
}

// 從 URL 參數獲取 token
onMounted(() => {
  const token = route.query.token
  
  if (!token) {
    showMessage('無效的重設密碼連結')
  } else {
    resetToken.value = token
  }
})
</script>

<style scoped>
.reset-password-page {
  background: var(--light-yellow);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.containerAcc {
  margin: auto;
  width: calc(300px + (300) * ((100vw - 480px) / (1200 - 480)));
  flex: 1;
  padding: 2rem 1rem;
}

.titleAcc h1 {
  font-size: 4em;
  font-weight: bold;
  margin-bottom: 20px;
  line-height: 1.1;
  text-align: center;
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

.alc {
  text-align: center;
}

.mgt {
  margin-top: 40px;
}

.error-text {
  color: red;
  font-size: 16px;
  margin-top: 10px;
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
  .titleAcc h1 {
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
