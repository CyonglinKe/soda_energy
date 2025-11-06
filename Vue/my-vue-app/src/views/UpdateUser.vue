<template>
  <div class="update-user-page">
    <div class="containerAcc">
      <div class="titleAcc">
        <h1 class="alc mgt">更新個人資料</h1>
      </div>

      <div v-if="message" :class="['message-container', messageType]">
        {{ message }}
      </div>

      <form class="formAcc" @submit.prevent="handleUpdate">
        <label for="userName">使用者名稱</label>
        <input 
          type="text" 
          id="userName" 
          v-model="form.username"
          placeholder="test"
          required
        >

        <label for="firstName">姓氏</label>
        <input 
          type="text" 
          id="firstName" 
          v-model="form.firstName"
          placeholder="王"
        >

        <label for="lastName">名字</label>
        <input 
          type="text" 
          id="lastName" 
          v-model="form.lastName"
          placeholder="小明"
        >

        <label for="address">地址</label>
        <input 
          type="text" 
          id="address" 
          v-model="form.address"
          placeholder="請輸入地址"
        >

        <button 
          type="submit" 
          class="btn btn-l alc"
          :disabled="loading"
        >
          {{ loading ? '更新中...' : '更新' }}
        </button>

        <p class="alc">
          <router-link to="/member" class="link">返回會員中心</router-link>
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
  firstName: '',
  lastName: '',
  address: ''
})

const loading = ref(false)
const message = ref('')
const messageType = ref('error')
const isDataLoaded = ref(false)

// 顯示訊息
function showMessage(msg, type = 'error') {
  message.value = msg
  messageType.value = type
  
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

// 載入用戶資料
async function loadUserData() {
  if (!authStore.isLoggedIn) {
    alert('尚未登入，請先登入')
    router.push('/login')
    return
  }

  const token = authStore.token
  const userId = authStore.user.id

  try {
    const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/User/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    const data = response.data
    console.log('取得的使用者資料:', data)

    // 填充表單
    form.value = {
      username: data.username || '',
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      address: data.address || ''
    }

    isDataLoaded.value = true
  } catch (error) {
    console.error('載入失敗:', error)
    
    if (error.response?.status === 401) {
      alert('登入驗證已過期，請重新登入')
      authStore.logout()
      router.push('/login')
    } else {
      alert('無法載入使用者資料')
    }
  }
}

// 更新用戶資訊
async function handleUpdate() {
  const { username, firstName, lastName, address } = form.value

  // 驗證必填欄位
  if (!username) {
    showMessage('請輸入使用者名稱')
    return
  }

  const token = authStore.token
  const userId = authStore.user.id

  loading.value = true

  const payload = {
    Username: username,
    FirstName: firstName || '',
    LastName: lastName || '',
    Address: address || ''
  }

  console.log('送到 API 的資料:', payload)

  try {
    const response = await axios.put(
      `${import.meta.env.VITE_API_BASE_URL}/UpdateUserInfo/${userId}`, 
      payload,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    )

    showMessage(response.data.message || '更新成功！', 'success')
    
    // 更新 authStore 中的用戶資訊
    authStore.user.username = username
    localStorage.setItem('user', JSON.stringify(authStore.user))
    
  } catch (error) {
    console.error('更新錯誤:', error)
    
    if (error.response?.status === 401) {
      alert('登入驗證已過期，請重新登入')
      authStore.logout()
      router.push('/login')
    } else {
      showMessage(error.response?.data?.message || '更新失敗')
    }
  } finally {
    loading.value = false
  }
}

// 頁面載入時檢查登入狀態並載入資料
onMounted(() => {
  if (!authStore.isLoggedIn) {
    alert('尚未登入，請先登入')
    router.push('/login')
    return
  }

  // 檢查 token
  if (!authStore.token) {
    alert('登入逾時，請重新登入')
    authStore.logout()
    router.push('/login')
    return
  }

  loadUserData()
})
</script>

<style scoped>
.update-user-page {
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
