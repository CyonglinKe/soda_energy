<template>
  <div class="member-system-page">
    <div class="containerAcc">
      <div class="titleAcc">
        <h1 class="alc mgt">會員系統</h1>
        <p class="alc">
          歡迎會員
          <span class="user_name">{{ userName }}</span>
          <span v-if="isLoggedIn" class="logout-btn" @click="handleLogout">登出</span>
        </p>
        <p class="alc" id="email-verification-status">
          <span v-if="emailVerified" class="email-verified">✓ 郵件已驗證</span>
          <span 
            v-else 
            class="email-verification-link" 
            @click="resendVerificationEmail"
            title="點擊重新發送驗證郵件"
          >
            ⚠ 郵件未驗證（點此重新發送驗證郵件）
          </span>
        </p>
      </div>

      <div class="fr mgt">
        <!-- 修改會員資訊 -->
        <div class="side2 bdr">
          <h3 class="mgt alc">修改會員資訊</h3>
          <button type="button" class="btn-l btn-2" @click="navigateTo('/update-user')">
            前往
          </button>
        </div>

        <!-- 修改密碼 -->
        <div class="side2 bdr">
          <h3 class="mgt alc">修改密碼</h3>
          <button type="button" class="btn-l btn-2" @click="navigateTo('/reset-password')">
            前往
          </button>
        </div>

        <!-- 訂單查詢 -->
        <div class="side2 bdr">
          <h3 class="mgt alc">訂單查詢</h3>
          <button type="button" class="btn-l btn-2" @click="navigateTo('/order-history')">
            前往
          </button>
        </div>

        <!-- 用戶管理（僅管理員可見） -->
        <div v-if="isAdmin" class="side2 bdr">
          <h3 class="mgt alc">用戶管理</h3>
          <button type="button" class="btn-l btn-2" @click="navigateTo('/dashboard?tab=users')">
            前往
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const userName = ref('訪客（未登入）')
const emailVerified = ref(false)
const loading = ref(false)

const isLoggedIn = computed(() => authStore.isLoggedIn)
const isAdmin = computed(() => authStore.isAdmin)

// 導航函數
function navigateTo(url) {
  if (!isLoggedIn.value) {
    alert('請先登入才能使用此功能')
    localStorage.setItem('redirectAfterLogin', url)
    router.push('/login')
  } else {
    router.push(url)
  }
}

// 登出
async function handleLogout() {
  if (confirm('確定要登出嗎？')) {
    await authStore.logout()
    router.push('/login')
  }
}

// 重新發送驗證郵件
async function resendVerificationEmail() {
  if (!authStore.user || !authStore.user.email) {
    alert('無法取得用戶郵件地址')
    return
  }

  loading.value = true

  try {
    const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/Auth/resend-verification`, {
      email: authStore.user.email
    })

    if (response.data.success) {
      alert(`✅ 驗證郵件已重新發送！\n請檢查您的郵箱：${authStore.user.email}`)
      
      // 重新獲取用戶資訊
      await refreshUserInfo()
    } else {
      alert('❌ ' + (response.data.message || '發送失敗，請稍後再試'))
    }
  } catch (error) {
    console.error('重新發送驗證郵件錯誤:', error)
    
    if (error.response?.data?.message) {
      alert('❌ ' + error.response.data.message)
    } else {
      alert('❌ 發送驗證郵件時發生錯誤，請稍後再試')
    }
  } finally {
    loading.value = false
  }
}

// 從後端重新獲取最新的用戶資訊
async function refreshUserInfo() {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/User/me`, {
      headers: {
        'Authorization': `Bearer ${authStore.token}`
      }
    })

    if (response.data) {
      const user = response.data
      
      // 更新 authStore 中的用戶資訊
      authStore.user = {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        emailVerified: user.isEmailVerified || false
      }

      // 更新 localStorage
      localStorage.setItem('user', JSON.stringify(authStore.user))
      
      console.log('✅ 用戶資訊已更新:', user)
      
      // 更新顯示
      emailVerified.value = user.isEmailVerified || false
    }
  } catch (error) {
    console.error('❌ 獲取用戶資訊失敗:', error)
    
    if (error.response?.status === 401) {
      console.log('Token 可能已過期，請重新登入')
      authStore.logout()
      router.push('/login')
    }
  }
}

// 頁面載入時初始化
onMounted(async () => {
  // 檢查是否登入
  if (!isLoggedIn.value) {
    // 保存當前頁面，以便登入後返回
    localStorage.setItem('redirectAfterLogin', '/member')
    return
  }

  // 已登入：從後端重新獲取最新的用戶資訊
  await refreshUserInfo()
  
  // 顯示用戶名稱
  const user = authStore.user
  if (user) {
    userName.value = user.username || user.email || user.id || '會員'
    emailVerified.value = user.emailVerified || false
  }
})
</script>

<style scoped>
.member-system-page {
  background: var(--light-yellow);
  min-height: 100vh;
  padding: 40px 20px;
}

.containerAcc {
  margin: auto;
  width: calc(300px + (300) * ((100vw - 480px) / (1200 - 480)));
  /* 在 480px 寬螢幕時寬度約為 300px
     在 1200px 寬螢幕時寬度約為 800px
     之間會平滑變化 */
  position: relative;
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

.logout-btn {
  cursor: pointer;
  color: var(--main-orange);
  text-decoration: underline;
  margin-left: 10px;
}

.email-verification-link {
  cursor: pointer;
  color: var(--main-orange);
  text-decoration: underline;
  transition: color 0.3s ease;
}

.email-verification-link:hover {
  color: #ff6b35;
  font-weight: bold;
}

.email-verified {
  margin-top: 20px;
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

.size-12 {
  font-size: 12px;
}

.in {
  display: flex;
  justify-content: start;
  gap: 15%;
}

.side {
  width: 40%;
}

.side2 {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 300px;
}

.fr {
  margin: 20px auto;
  font-size: 30px;
  display: flex;
  border-radius: 40px;
  justify-content: center;
  align-items: center;
  background-color: var(--light-orange);
  position: relative;
}

.btn-2 {
  height: 50px;
  line-height: 20px;
  font-size: 20px;
  width: 50%;
  color: #333;
  margin: 50px;
  border: 1px solid var(--main-black);
}

@media (max-width: 1120px) {
  .fr {
    font-size: 30px;
    min-width: 600px;
    right: 30px;
  }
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

  .fr {
    min-width: 300px;
    flex-direction: column;
    right: 0px;
  }

  .side2 {
    width: 100%;
  }

  .btn-2 {
    margin: 30px 90px 30px;
  }
}
</style>

