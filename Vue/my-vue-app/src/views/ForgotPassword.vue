<template>
  <div class="forgot-password-page">
    <div class="containerAcc">
      <div v-if="message" :class="['message-container', messageType]">
        {{ message }}
      </div>

      <div class="titleAcc">
        <h1 class="alc mgt">忘記密碼</h1>
        <p class="alc">請輸入您的電子郵件，我們將會寄送密碼重設連結給您。</p>
      </div>

      <form class="formAcc mgt" @submit.prevent="handleSendEmail">
        <label for="email">電子郵箱</label>
        <input 
          type="email" 
          id="email" 
          v-model="email"
          placeholder="abc123@gmail.com"
          required
        >

        <button 
          type="submit" 
          class="btn btn-l send"
          :disabled="loading"
        >
          {{ loading ? '發送中...' : '送信' }}
        </button>

        <p class="alc">
          <router-link to="/login" class="link">返回登入頁面</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

const email = ref('')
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

// 發送重設密碼郵件
async function handleSendEmail() {
  const emailValue = email.value.trim()

  // 驗證輸入
  if (!emailValue) {
    showMessage('請輸入完整內容')
    return
  }

  // 驗證 Email 格式
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(emailValue)) {
    showMessage('Email 格式不正確')
    return
  }

  loading.value = true

  try {
    const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/Auth/forgot-password`, {
      Email: emailValue
    })

    if (response.data) {
      showMessage(response.data.message || '密碼重設郵件已發送', 'success')
      
      // 清空表單
      email.value = ''
      
      // 3 秒後跳轉到登入頁面
      setTimeout(() => {
        router.push('/login')
      }, 3000)
    }
  } catch (error) {
    console.error('發送郵件錯誤:', error)
    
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
        // 其他錯誤
        showMessage(data.message || '發送失敗，請稍後再試')
      } else if (status === 404) {
        showMessage('找不到此郵件地址')
      } else {
        showMessage('發送失敗，請稍後再試')
      }
    } else {
      showMessage('無法連線到伺服器')
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.forgot-password-page {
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
}

.titleAcc {
  width: 100%;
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

.containerAcc h1 {
  font-size: 4em;
  font-weight: bold;
  margin-bottom: 20px;
  line-height: 1.1;
}

.containerAcc p {
  font-size: 18px;
  color: var(--main-gray);
  margin-bottom: 20px;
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

