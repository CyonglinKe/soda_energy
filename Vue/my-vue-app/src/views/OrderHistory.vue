<template>
服从
  <div class="order-history-page">
    <!-- 簡單的頁首 -->
    <div class="page-header">
      <router-link to="/">
        <img class="logo" src="/images/logo.png" alt="logo">
      </router-link>
      <router-link to="/member" class="back-btn">返回會員中心</router-link>
    </div>

    <!-- 主要內容 -->
    <div class="order-history-main">
      <div class="container">
        <h1 class="page-title">訂單查詢</h1>
        <p class="user-info">會員：<span>{{ userName }}</span></p>

        <!-- 載入提示 -->
        <div v-if="loading" class="loading-indicator">
          <p>載入訂單資料中...</p>
        </div>

        <!-- 錯誤提示 -->
        <div v-if="error && !loading" class="error-maymentage">
          <p>無法載入訂單資料，請稍後再試</p>
        </div>

        <!-- 無訂單提示 -->
        <div v-if="!loading && !error && orders.length === 0" class="no-orders">
          <p>您目前沒有任何訂單</p>
          <router-link to="/products" class="btn-primary">前往購物</router-link>
        </div>

        <!-- 訂單列表 -->
        <div v-if="!loading && !error && orders.length > 0" class="orders-container">
          <div 
            v-for="order in orders" 
            :key="order.orderID" 
            class="order-card"
          >
            <!-- 訂單卡片內容 -->
            <div class="order-card-header">
              <div>
                <div class="order-number">訂單編號：{{ order.orderID }}</div>
                <div class="order-date">{{ formatDate(order.orderDate) }}</div>
              </div>
              <span :class="`status-badge ${getStatusClass(order.status, 'order')}`">
                {{ getStatusText(order.status, 'order') }}
              </span>
            </div>

            <div class="order-card-body">
              <div class="order-info-item">
                <span class="order-info-label">付款狀態</span>
                <span :class="`status-badge ${getStatusClass(order.paymentStatus, 'payment')}`">
                  {{ getStatusText(order.paymentStatus, 'payment') }}
                </span>
              </div>
              <div class="order-info-item">
                <span class="order-info-label">運送狀態</span>
                <span :class="`status-badge ${getStatusClass(order.shippingStatus, 'shipping')}`">
                  {{ getStatusText(order.shippingStatus, 'shipping') }}
                </span>
              </div>
              <div class="order-info-item">
                <span class="order-info-label">付款方式</span>
                <span class="order-info-value">{{ order.paymentMethod || '未指定' }}</span>
              </div>
              <div class="order-info-item">
                <span class="order-info-label">收件人</span>
                <span class="order-info-value">{{ order.receiverName || '未指定' }}</span>
              </div>
            </div>

            <div class="order-card-footer">
              <div class="order-total">總金額：${{ formatCurrency(order.totalAmount) }}</div>
              <button 
                class="view-details-btn" 
                @click="viewOrderDetails(order.orderID)"
              >
                查看詳情
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 訂單詳情彈窗 -->
    <teleport to="body">
      <div v-if="selectedOrder" class="modal" @click="closeModal">
        <div class="modal-content" @click.stop>
          <span class="close-btn" @click="closeModal">&times;</span>
          <h2>訂單詳情</h2>
          <div class="order-details">
            <OrderDetails :order="selectedOrder" />
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const userName = ref('載入中...')
const orders = ref([])
const loading = ref(true)
const error = ref(false)
const selectedOrder = ref(null)

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '未知日期'
  
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

// 格式化金額
function formatCurrency(amount) {
  if (!amount) return '0'
  return Number(amount).toLocaleString('zh-TW')
}

// 取得狀態 CSS 類別
function getStatusClass(status, type = 'order') {
  const lowerStatus = (status || '').toLowerCase()
  
  if (type === 'order') {
    if (['pending', '待處理'].includes(lowerStatus)) return 'status-pending'
    if (['processing', '處理中'].includes(lowerStatus)) return 'status-processing'
    if (['completed', '已完成'].includes(lowerStatus)) return 'status-completed'
    if (['cancelled', '已取消'].includes(lowerStatus)) return 'status-cancelled'
    return 'status-pending'
  } else if (type === 'payment') {
    if (['paid', '已付款'].includes(lowerStatus)) return 'status-paid'
    if (['unpaid', '未付款'].includes(lowerStatus)) return 'status-unpaid'
    if (['pending', '處理中'].includes(lowerStatus)) return 'status-pending'
    return 'status-unpaid'
  } else if (type === 'shipping') {
    if (['preparing', '準備中'].includes(lowerStatus)) return 'status-pending'
    if (['shipped', '已出貨'].includes(lowerStatus)) return 'status-shipped'
    if (['delivered', '已送達'].includes(lowerStatus)) return 'status-delivered'
    return 'status-pending'
  }
  
  return 'status-pending'
}

// 取得狀態文字
function getStatusText(status, type = 'order') {
  const lowerStatus = (status || '').toLowerCase()
  
  const statusMap = {
    order: {
      'pending': '待處理',
      '處理中': '待處理',
      'processing': '處理中',
      'completed': '已完成',
      '已完成': '已完成',
      'cancelled': '已取消',
      '已取消': '已取消'
    },
    payment: {
      'paid': '已付款',
      '已付款': '已付款',
      'unpaid': '未付款',
      '未付款': '未付款',
      'pending': '處理中',
      '處理中': '處理中'
    },
    shipping: {
      'preparing': '準備中',
      '準備中': '準備中',
      'shipped': '已出貨',
      '已出貨': '已出貨',
      'delivered': '已送達',
      '已送達': '已送達'
    }
  }
  
  return statusMap[type]?.[lowerStatus] || status || '未知'
}

// 查看訂單詳情
async function viewOrderDetails(orderId) {
  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_BASE_URL}/Orders/${orderId}`,
      {
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      }
    )
    
    selectedOrder.value = response.data
  } catch (error) {
    console.error('載入訂單詳情錯誤:', error)
    alert('無法載入訂單詳情，請稍後再試')
  }
}

// 關閉彈窗
function closeModal() {
  selectedOrder.value = null
}

// 載入訂單
async function loadOrders() {
  if (!authStore.isLoggedIn) {
    alert('請先登入才能查看訂單')
    router.push('/login')
    return
  }

  loading.value = true
  error.value = false

  try {
    // 更新用戶名稱
    userName.value = authStore.user?.username || authStore.user?.email || '會員'

    // 取得訂單列表
    const response = await axios.get(
      `${import.meta.env.VITE_API_BASE_URL}/Orders`,
      {
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      }
    )

    // 按照日期排序（最新的在前）
    orders.value = (response.data || []).sort((a, b) => {
      return new Date(b.orderDate) - new Date(a.orderDate)
    })

  } catch (err) {
    console.error('載入訂單錯誤:', err)
    error.value = true
    
    if (err.response?.status === 401) {
      alert('登入已過期，請重新登入')
      authStore.logout()
      router.push('/login')
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadOrders()
})
</script>

<!-- 簡化的訂單詳情子組件 -->
<script>
import { defineComponent } from 'vue'

const OrderDetails = defineComponent({
  props: ['order'],
  methods: {
    formatDate(dateString) {
      if (!dateString) return '未知日期'
      const date = new Date(dateString)
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },
    formatCurrency(amount) {
      if (!amount) return '0'
      return Number(amount).toLocaleString('zh-TW')
    }
  },
  template: `
    <div>
      <div class="detail-section">
        <h3>訂單資訊</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">訂單編號</span>
            <span class="detail-value">{{ order.orderID }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">訂單日期</span>
            <span class="detail-value">{{ formatDate(order.orderDate) }}</span>
          </div>
        </div>
      </div>
      <div class="detail-section">
        <h3>付款資訊</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">付款方式</span>
            <span class="detail-value">{{ order.paymentMethod || '未指定' }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">總金額</span>
            <span class="detail-value" style="color: var(--main-orange); font-size: 1.3em;">${{ formatCurrency(order.totalAmount) }}</span>
          </div>
        </div>
      </div>
    </div>
  `
})

export default {
  components: {
    OrderDetails
  }
}
</script>

<style scoped>
.order-history-page {
  background: var(--light-yellow);
  min-height: 100vh;
}

.page-header {
  border-bottom: 1px solid var(--main-gray-drck);
  padding: 0 250px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 90px;
  color: var(--main-orange);
}

.page-header a {
  color: var(--main-orange);
  text-decoration: none;
}

.logo {
  height: 50px;
}

.back-btn {
  padding: 5px 15px;
  border: 1px solid var(--main-orange);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: var(--main-orange);
  color: white;
}

.order-history-main {
  min-height: calc(100vh - 90px);
  padding: 40px 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 3em;
  font-weight: bold;
  margin-bottom: 20px;
  text-align: center;
  color: var(--main-black);
}

.user-info {
  text-align: center;
  font-size: 1.2em;
  margin-bottom: 40px;
  color: var(--main-gray);
}

.user-info span {
  color: var(--main-orange);
  font-weight: bold;
}

.loading-indicator,
.error-message,
.no-orders {
  text-align: center;
  padding: 60px 20px;
  font-size: 1.2em;
  color: var(--main-gray);
}

.no-orders {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.btn-primary {
  background: var(--main-orange);
  color: white;
  padding: 15px 40px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 1.1em;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: var(--drck-orange);
  transform: translateY(-2px);
}

.orders-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.order-card {
  background: white;
  border: 2px solid var(--main-gray-light);
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.order-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-3px);
}

.order-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--main-gray-light);
  margin-bottom: 20px;
}

.order-number {
  font-size: 1.3em;
  font-weight: bold;
  color: var(--main-black);
}

.order-date {
  color: var(--main-gray);
  font-size: 1em;
}

.order-card-body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.order-info-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.order-info-label {
  font-size: 0.9em;
  color: var(--main-gray);
}

.order-info-value {
  font-size: 1.1em;
  font-weight: 600;
  color: var(--main-black);
}

.status-badge {
  display: inline-block;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9em;
  font-weight: bold;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-processing {
  background: #d1ecf1;
  color: #0c5460;
}

.status-completed {
  background: #d4edda;
  color: #155724;
}

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.status-paid {
  background: #d4edda;
  color: #155724;
}

.status-unpaid {
  background: #f8d7da;
  color: #721c24;
}

.status-shipped {
  background: #d1ecf1;
  color: #0c5460;
}

.status-delivered {
  background: #d4edda;
  color: #155724;
}

.order-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 2px solid var(--main-gray-light);
}

.order-total {
  font-size: 1.5em;
  font-weight: bold;
  color: var(--main-orange);
}

.view-details-btn {
  background: var(--main-orange);
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-details-btn:hover {
  background: var(--drck-orange);
  transform: translateY(-2px);
}

/* 彈窗樣式 */
.modal {
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background-color: white;
  padding: 40px;
  border-radius: 15px;
  width: 90%;
  max-width: 800px;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
}

.close-btn {
  position: absolute;
  right: 20px;
  top: 20px;
  font-size: 2em;
  color: var(--main-gray);
  cursor: pointer;
  transition: color 0.3s ease;
}

.close-btn:hover {
  color: var(--main-orange);
}

.modal-content h2 {
  margin-bottom: 30px;
  color: var(--main-black);
  font-size: 2em;
}

.detail-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--main-gray-light);
}

.detail-section h3 {
  font-size: 1.3em;
  margin-bottom: 15px;
  color: var(--main-orange);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.detail-label {
  font-size: 0.9em;
  color: var(--main-gray);
}

.detail-value {
  font-size: 1.1em;
  font-weight: 600;
  color: var(--main-black);
}

@media (max-width: 1200px) {
  .page-header {
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 0 20px;
    flex-direction: column;
    height: auto;
    padding: 15px 20px;
    gap: 10px;
  }

  .logo {
    height: 40px;
  }

  .page-title {
    font-size: 2em;
  }

  .order-card {
    padding: 20px;
  }

  .order-card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .order-card-body {
    grid-template-columns: 1fr;
 транспорт gap: 15px;
  }

  .order-card-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .view-details-btn {
    width: 100%;
  }

  .modal-content {
    padding: 25px;
    width: 95%;
  }

  .modal-content h2 {
    font-size: 1.5em;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
