# Vue 3 遷移完整指南

## 📋 步驟 1：設置 Vue 3 專案環境

### 1.1 安裝依賴

```bash
# 在新目錄初始化 Vue 專案
npm create vue@latest soda-vue-frontend
# 或使用 vite
npm create vite@latest soda-vue-frontend -- --template vue

cd soda-vue-frontend

# 安裝核心依賴
npm install vue@latest vue-router@latest pinia@latest

# 安裝 API 工具
npm install axios

# 安裝 UI 框架（可選）
npm install bootstrap-vue-next  # Vue 3 版本
# 或
npm install element-plus

# 安裝圖標庫
npm install @fortawesome/fontawesome-free
# 或
npm install @element-plus/icons-vue
```

### 1.2 專案結構規劃

```
soda-vue-frontend/
├── public/                 # 靜態資源（圖片、字體等）
│   ├── images/
│   ├── fonts/
│   └── Texture/
├── src/
│   ├── assets/            # 開發用資源
│   │   ├── css/
│   │   │   ├── main.css
│   │   │   ├── reset.css
│   │   │   └── variables.css
│   │   └── scss/
│   ├── components/        # 可重用組件
│   │   ├── common/
│   │   │   ├── Navbar.vue
│   │   │   ├── Footer.vue
│   │   │   └── ShoppingCart.vue
│   │   ├── product/
│   │   │   ├── ProductCard.vue
│   │   │   ├── ProductDetail.vue
│   │   │   └── ProductCarousel.vue
│   │   └── auth/
│   │       └── LoginForm.vue
│   ├── views/             # 頁面視圖
│   │   ├── Home.vue
│   │   ├── Products.vue
│   │   ├── ProductDetail.vue
│   │   ├── Cart.vue
│   │   ├── Checkout.vue
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   ├── Member.vue
│   │   └── Dashboard.vue
│   ├── stores/            # Pinia 狀態管理
│   │   ├── auth.js       # 會員狀態
│   │   ├── cart.js       # 購物車狀態
│   │   └── product.js    # 商品狀態
│   ├── composables/       # 組合式函數
│   │   ├── useApi.js     # API 請求封裝
│   │   ├── useAuth.js    # 認證邏輯
│   │   └── useCart.js    # 購物車邏輯
│   ├── services/          # API 服務
│   │   ├── authService.js
│   │   ├── productService.js
│   │   └── orderService.js
│   ├── utils/             # 工具函數
│   │   ├── helpers.js
│   │   └── constants.js
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── App.vue
│   └── main.js
├── .env                   # 環境變數
└── package.json
```

---

## 📋 步驟 2：配置核心檔案

### 2.1 main.js 設定

```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/css/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
```

### 2.2 環境變數 (.env)

```env
VITE_API_BASE_URL=https://localhost:7085/api
VITE_APP_NAME=SODA
```

### 2.3 router/index.js 路由配置

```javascript
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('../views/Products.vue')
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetail.vue')
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/Cart.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('../views/Checkout.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/member',
    name: 'Member',
    component: () => import('../views/Member.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component:「() => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守衛 - 處理認證
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const isLoggedIn = !!token
  
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
```

---

## 📋 步驟 3：設置 Pinia 狀態管理

### 3.1 stores/auth.js - 會員狀態管理

```javascript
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
        token.value = response.data.token vibrating 
        user.value = response.data.user
        
        // 保存到 localStorage
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
        
        // 設置 axios 預設 header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        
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
```

### 3.2 stores/cart.js - 購物車狀態管理

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 狀態
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

  // 計算屬性
  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  // Actions
  function addToCart(product) {
    const existingItem = items.value.find(
      item => item.productId === product.id && item.size === product.size
    )

    if (existingItem) {
      existingItem.quantity += product.quantity
    } else {
      items.value.push({
        productId: product.id,
        name: product.name,
        size: product.size,
        price: product.price,
        quantity: product.quantity,
        imageUrl: product.imageUrl
      })
    }

    saveToLocalStorage()
  }

  function removeFromCart(productId) {
    items.value = items.value.filter(item => item.productId !== productId)
    saveToLocalStorage()
  }

  function updateQuantity(productId, quantity) {
    const item = items.value.find(item => item.productId === productId)
    if (item) {
      item.quantity = quantity
      if (quantity <= 0) {
        removeFromCart(productId)
      }
    }
    saveToLocalStorage()
  }

  function clearCart() {
    items.value = []
    saveToLocalStorage()
  }

  function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  return {
    items,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
```

---

## 📋 步驟 4：創建共用組件

### 4.1 components/common/Navbar.vue

```vue
<template>
  <header class="navbar">
    <div class="logo">
      <router-link to="/">
        <img src="/images/logo.png" alt="SODA Logo">
      </router-link>
    </div>

    <nav class="nav-menu" v-if="!isMobile">
      <router-link to="/about" class="nav-item">關於我們</router-link>
      <router-link to="/products" class="nav-item">商品</router-link>
      
      <button v-if="!authStore.isLoggedIn" @click="$router.push('/login')" class="nav-btn">
        <img src="/images/user.svg" alt="會員">
      </button>
      
      <button v-else @click="showUserMenu" class="nav-btn">
        {{ authStore.user?.username }}
      </button>

      <button @click="cartStore.openCart" class="nav-btn cart-btn">
        <img src="/images/shopping-cart.svg" alt="購物車">
        <span v-if="cartStore.totalItems > 0" class="cart-badge">
          {{ cartStore.totalItems }}
        </span>
      </button>
    </nav>

    <!-- 手機版選單 -->
    <button @click="toggleMobileMenu" class="mobile-menu-btn" v-if="isMobile">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <transition name="slide">
      <nav class="mobile-nav" v-if="isMobile && showMenu">
        <router-link to="/about">關於我們</router-link>
        <router-link to="/products">商品</router-link>
        <router-link to="/login">登入</router-link>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const isMobile = ref(window.innerWidth <= 768)
const showMenu = ref(false)

function toggleMobileMenu() {
  showMenu.value = !showMenu.value
}

function handleResize() {
  isMobile.value = window.innerWidth <= 768
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

async function showUserMenu() {
  // 顯示用戶下拉選單的邏輯
  const choice = confirm('是否要登出？')
  if (choice) {
    await authStore.logout()
    router.push('/login')
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: var(--main-color);
}

.nav-menu {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-btn {
  background: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  cursor: pointer;
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: red;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
</style>
```

### 4.2 components/product/ProductCard.vue

```vue
<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="product.imageUrl" :alt="product.name">
    </div>
    
    <div class="product-info">
      <h3>{{ product.name }}</h3>
      <div class="price">{{ formatPrice(product.price) }}</div>
      <div class="size">{{ product.size }}</div>
    </div>

    <div class="product-actions">
      <button @click="addToFavorites" class="btn-icon">
        <img src="/images/product/show1.png" alt="收藏">
      </button>
      <button @click="addToCart" class="btn-icon">
        <img src="/images/product/show2.png" alt="加入購物車">
      </button>
      <button @click="viewDetail" class="btn-icon">
        <img src="/images/product/show3.png" alt="查看詳情">
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/c后被
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()

function formatPrice(price) {
  return `$${price}`
}

function addToFavorites() {
  // 收藏邏輯
  console.log('Add to favorites:', props.product.id)
}

function addToCart() {
  cartStore.addToCart({
    id: props.product.id,
    name: props.product.name,
    size: props.product.size,
    price: props.product.price,
    quantity: 1,
    imageUrl: props.product.imageUrl
  })
}

function viewDetail() {
  router.push(`/product/${props.product.id}`)
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
}
</style>
```

---

## 📋 步驟 5：遷移頁面組件

### 5.1 views/Home.vue - 首頁

```vue
<template>
  <div class="home-page">
    <!-- 第一部分：主視覺 -->
    <section class="hero-section">
      <h1 class="title">
        <img src="/images/soda_title_big.png" alt="SODA">
        <img src="/images/Union.png" alt="X" class="union">
        <img src="/images/saja.png" alt="SAJA">
        <img src="/images/boys.png" alt="BOYS">
      </h1>
      <StarAnimation />
    </section>

    <!-- 第二部分：產品介紹 -->
    <section class="products-section">
      <ProductShowcase />
    </section>

    <!-- 第三部分：產品卡片 -->
    <section class="product-cards">
      <ProductCard 
        v-for="product in featuredProducts" 
        :key="product.id"
        :product="product"
      />
    </section>

    <!-- 第四部分：優惠活動 -->
    <section class="promotions">
      <PromotionSection />
    </section>

    <!-- Three.js 3D 效果 -->
    <Canvas3D />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ProductCard from '@/components/product/ProductCard.vue'
import { useProductStore } from '@/stores/product'

const productStore = useProductStore()
const featuredProducts = ref([])

onMounted(async () => {
  featuredProducts.value = await productStore.fetchFeaturedProducts()
})
</script>
```

### 5.2 views/Login.vue - 登入頁

```vue
<template>
  <div class="login-page">
    <div class="login-container">
      <h1>登入</h1>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>帳號或 Email</label>
          <input 
            v-model="form.usernameOrEmail" 
            type="text" 
            required
          >
        </div>

        <div class="form-group">
          <label>密碼</label>
          <input 
            v-model="form.password" 
            type="password" 
            required
          >
        </div>

        <div v-if="errorMessage" class="error">
          {{ errorMessage }}
        </div>

        <button type="submit" :disabled="loading" class="btn-primary">
          {{ loading ? '登入中...' : '登入' }}
        </button>
      </form>

      <router-link to="/register">還沒有帳號？註冊</router-link>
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
  loading.value = true
  errorMessage.value = ''

  const result = await authStore.login(
    form.value.usernameOrEmail,
    form.value.password
  )

  if (result.success) {
    // 登入成功，導向原本要去的頁面或首頁
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } else {
    errorMessage.value = result.message
  }

  loading.value = false
}
</script>
```

---

## 📋 步驟 6：整合 Three.js

### 6.1 components/common/Canvas3D.vue

```vue
<template>
  <div ref="canvasContainer" class="canvas-3d"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'

const canvasContainer = ref(null)
let scene, camera, renderer, canModel

onMounted(() => {
  initThreeJS()
})

onUnmounted(() => {
  if (renderer) {
    renderer.dispose()
  }
})

function initThreeJS() {
  // 場景
  scene = new THREE.Scene()
  scene.background = null
  
  // 相機
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.set(0, 0, 15)

  // 渲染器
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  canvasContainer.value.appendChild(renderer.domElement)

  // 燈光
  const ambient = new THREE.AmbientLight(0xffffff, 1.0)
  scene.add(ambient)
  
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.5)
  dirLight.position.set(5, 10, 5)
  scene.add(dirLight)

  // 載入模型
  loadModel()

  // 動畫
  animate()
}

function loadModel() {
  const mtlLoader = new MTLLoader()
  mtlLoader.setPath('/Texture/')
  mtlLoader.load('Soda_Can.mtl', (materials) => {
    materials.preload()
    
    const objLoader = new OBJLoader()
    objLoader.setMaterials(materials)
    objLoader.setPath('/Texture/')
    objLoader.load('Soda_Can.obj', (object) => {
      const CAN_SCALE = 0.3
      object.scale.set(CAN_SCALE, CAN_SCALE, CAN_SCALE)
      object.position.set(-14, 0, 0)
      scene.add(object)
      canModel = object
      camera.lookAt(0, 0, 0)
    })
  })
}

function animate() {
  requestAnimationFrame(animate)
  
  if (canModel) {
    canModel.rotation.z += 0.005
    canModel.rotation.y += 0.01
  }
  
  renderer.render(scene, camera)
}
</script>

<style scoped>
.canvas-3d {
  position: fixed;
  inset: 0;
  z-index: 15;
  pointer-events: none;
}
</style>
```

---

## 📋 步驟 7：服務層 API 封裝

### 7.1 services/authService.js

```javascript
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
```

### 7.2 services/productService.js

```javascript
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const productService = {
  async getAllProducts() {
    const response = await axios.get(`${API_BASE_URL}/Products`)
    return response.data
  },

  async getProductById(id) {
    const response = await axios.get(`${API_BASE_URL}/Products/${id}`)
    return response.data
  },

  async createProduct(productData, token) {
    const response = await axios.post(
      `${API_BASE_URL}/Products`,
      productData,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    return response.data
  }
}
```

---

## 📋 步驟 8：漸進式遷移策略

### 階段 1：設置基礎設施（1-2 天）
- ✅ 初始化 Vue 3 專案
- ✅ 配置路由和狀態管理
- ✅ 設置 API 服務層
- ✅ 移動靜態資源

### 階段 2：創建基礎組件（2-3 天）
- ✅ Navbar 和 Footer
- ✅ 登入/註冊表單
- ✅ 商品卡片
- ✅ 購物車組件

### 階段 3：遷移簡單頁面（3-4 天）
- ✅ 首頁（Home）
- ✅ 商品列表頁
- ✅ 登入/註冊頁
- ✅ 會員頁面

### 階段 4：遷移複雜功能（4-5 天）
- ✅ 商品詳情頁
- ✅ 購物車
- ✅ 結帳頁
- ✅ Dashboard 後台

### 階段 5：整合動畫和 3D（2-3 天）
- ✅ Three.js 整合
- ✅ GSAP 動畫
- ✅ 過場效果

### 階段 6：測試和優化（2-3 天）
- ✅ 功能測試
- ✅ 性能優化
- ✅ 響應式設計檢查
- ✅ 瀏覽器相容性測試

**總預估時間：2-3 週**

---

## 📋 步驟 9：遷移檢查清單

### 功能檢查
- [ ] 會員系統（登入、註冊、登出）
- [ ] 商品展示（列表、詳情）
- [ ] 購物車功能
- [ ] 結帳流程
- [ ] 訂單歷史
- [ ] Dashboard 管理功能
- [ ] 收藏功能
- [ ] 優惠券系統

### 技術檢查
- [ ] 路由守衛正常運作
- [ ] 狀態管理正確
- [ ] API 請求正常
- [ ] 響應式設計
- [ ] Three.js 動畫
- [ ] 過渡動畫
- [ ] 錯誤處理
- [ ] 載入狀態

### 性能優化
- [ ] 代碼分割
- [ ] 圖片懶加載
- [ ] API 快取
- [ ] 組件懶加載
- [ ] Bundle 優化

---

## 📋 快速開始命令

```bash
# 1. 創建專案
npm create vue@latest soda-vue-frontend
cd soda-vue-frontend

# 2. 安裝依賴
npm install vue-router pinia axios

# 3. 開發
npm run dev

# 4. 構建
npm run build
```

---

## ⚠️ 注意事項

1. **漸進式遷移**：不要一次性重寫所有頁面，逐步遷移
2. **保留原專案**：在完成遷移前，保留原始 HTML 版本
3. **API 兼容**：確保 Vue 版本使用的 API 與後端兼容
4. **狀態持久化**：使用 localStorage 保持登入狀態
5. **錯誤處理**：添加全局錯誤處理和用戶友好的錯誤訊息
6. **SEO 優化**：考慮使用 SSR（Nuxt.js）如果需要 SEO

