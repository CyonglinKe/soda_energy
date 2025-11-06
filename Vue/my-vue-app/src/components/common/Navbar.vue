<template>
  <header class="header">
    <!-- 手機版漢堡選單按鈕 -->
    <nav class="mobile-toggle" @click="toggleMobileMenu" v-if="isMobile">
      <div class="bar" :class="{ change: showMenu }"></div>
      <div class="bar" :class="{ change: showMenu }"></div>
      <div class="bar" :class="{ change: showMenu }"></div>
      <div class="bar" :class="{ change: showMenu }"></div>
    </nav>

    <!-- Logo -->
    <div class="logoBox">
      <router-link to="/">
        <img src="/images/logo.png" alt="SODA Logo">
      </router-link>
    </div>

    <!-- 桌機版選單 -->
    <div class="navBox show" v-if="!isMobile">
      <ul class="navUl">
        <li class="navBtn navTxtBtn">
          <router-link to="/about">關於我們</router-link>
        </li>
        <li class="navBtn navTxtBtn">
          <router-link to="/products">商品</router-link>
        </li>
        <li class="navBtn navIconBtn" v-if="!authStore.isLoggedIn">
          <router-link to="/login">
            <img src="/images/user.svg" alt="會員">
          </router-link>
        </li>
        <li class="navBtn navIconBtn" v-else>
          <router-link to="/member" class="user-link">
            <img src="/images/user.svg" alt="會員">
          </router-link>
        </li>
        <li class="navBtn navIconBtn openCart-btn separateRight" style="position: relative;">
          <a href="javascript:void(0)" @click="openCart">
            <img src="/images/shopping-cart.svg" alt="購物車">
            <span v-if="cartStore.totalItems > 0" class="shoppingCart-badge">
              {{ cartStore.totalItems > 99 ? '99+' : cartStore.totalItems }}
            </span>
          </a>
        </li>
      </ul>
    </div>

    <!-- 手機版全屏選單 -->
    <transition name="fade">
      <div id="myNav" class="overlay" :class="{ change: showMenu }" v-if="isMobile">
        <div class="overlay-content">
          <a @click="goToAbout">關於我們</a>
          <a @click="goToProducts">商品</a>
          <a @click="goToLogin" v-if="!authStore.isLoggedIn">登入</a>
          <a @click="goToMember" v-else>會員中心</a>
          <a @click="openCart">購物車 ({{ cartStore.totalItems }})</a>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const isMobile = ref(window.innerWidth <= 768)
const showMenu = ref(false)

// 檢測螢幕大小
function handleResize() {
  isMobile.value = window.innerWidth <= 768
  if (!isMobile.value) {
    showMenu.value = false
  }
}

// 切換手機版選單
function toggleMobileMenu() {
  showMenu.value = !showMenu.value
}

// 用戶選單（已移除，改為直接導航到會員中心）
// 如果需要登出功能，可以在 Member.vue 頁面中提供

// 開啟購物車（從 Navbar 點擊時，不需要對焦到特定商品）
function openCart() {
  if (window.openCart) {
    window.openCart() // 不傳入 productId，只打開購物車
  } else {
    console.log('購物車組件尚未初始化')
  }
  
  if (isMobile.value) {
    showMenu.value = false
  }
}

// 導航功能
function goToAbout() {
  router.push('/about')
  showMenu.value = false
}

function goToProducts() {
  router.push('/products')
  showMenu.value = false
}

function goToLogin() {
  router.push('/login')
  showMenu.value = false
}

function goToMember() {
  router.push('/member')
  showMenu.value = false
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.header {
  box-sizing: content-box;
  background-color: var(--main-color);
  height: 40px;
  font-family: Arial, Helvetica, sans-serif;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  position: relative;
  list-style: none;
  z-index: 100;
}

/* 手機版漢堡選單 */
.mobile-toggle {
  visibility: visible;
  position: absolute;
  width: 2em;
  height: 1em;
  top: calc(40px - 0.5em);
  right: 35px;
  cursor: pointer;
  display: none;
}

.mobile-toggle .bar {
  width: 100%;
  height: 2px;
  position: absolute;
  background-color: var(--main-gray);
  transition: all 0.4s ease;
}

.mobile-toggle .bar:nth-of-type(1) {
  top: 0;
}

.mobile-toggle .bar:nth-of-type(2) {
  top: calc(0.5em - 1px);
}

.mobile-toggle .bar:nth-of-type(3) {
  top: calc(0.5em - 1px);
}

.mobile-toggle .bar:nth-of-type(4) {
  bottom: 0;
}

.mobile-toggle .bar.change:nth-of-type(1) {
  opacity: 0;
}

.mobile-toggle .bar.change:nth-of-type(2) {
  transform: rotate(40deg);
}

.mobile-toggle .bar.change:nth-of-type(3) {
  transform: rotate(-40deg);
}

.mobile-toggle .bar.change:nth-of-type(4) {
  opacity: 0;
}

.header img {
  object-fit: contain;
  height: 100%;
  vertical-align: middle;
}

.logoBox {
  height: 40px;
}

.logoBox a {
  display: inline-block;
  height: 100%;
}

.navUl {
  margin-top: auto;
  list-style: none;
  display: flex;
  gap: 10px;
  text-align: center;
  line-height: 50px;
  margin: 0;
  padding: 0;
}

.navUl a {
  color: #000;
  text-decoration: none;
  font-family: Arial, Helvetica, sans-serif;
  font-weight: bold;
  display: block;
  width: 100%;
  height: 100%;
}

.user-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  width: 100%;
  height: 100%;
}

.user-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  text-decoration: none;
}

.navTxtBtn {
  height: 50px;
  width: 100px;
  background: white;
  border-radius: 30px;
}

.navIconBtn {
  height: 50px;
  width: 50px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.navIconBtn img {
  height: 20px;
  width: 20px;
}

.shoppingCart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: red;
  color: white;
  border-radius: 50%;
  min-width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  padding: 2px 4px;
}

.navBtn {
  transition: transform 0.2s ease-in-out;
}

.navBtn:hover {
  cursor: pointer;
  animation: heartBeat 0.5s cubic-bezier(0.075, 0.82, 0.165, 1);
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  30% { transform: scale(0.95); }
  60% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.separateRight {
  margin-right: 0;
}

/* 手機版全屏選單 */
.overlay {
  height: 0%;
  width: 100%;
  position: fixed;
  z-index: 1000;
  top: 80px;
  left: 0;
  background-color: rgba(0, 0, 0, 0.9);
  overflow-y: hidden;
  transition: 0.5s;
}

.overlay.change {
  height: 100%;
}

.overlay-content {
  position: relative;
  top: 25%;
  width: 100%;
  text-align: center;
  margin-top: 30px;
}

.overlay-content a {
  padding: 8px;
  text-decoration: none;
  font-size: 36px;
  color: #818181;
  display: block;
  transition: 0.3s;
  cursor: pointer;
}

.overlay-content a:hover,
.overlay-content a:focus {
  color: #f1f1f1;
}

/* 響應式 */
@media (max-width: 768px) {
  .header {
    height: 40px;
  }

  .mobile-toggle {
    display: block;
  }

  .navBox.show {
    display: none;
  }

  .overlay {
    top: 80px;
  }
}

@media (min-width: 769px) {
  .mobile-toggle {
    display: none;
  }

  .overlay {
    display: none !important;
  }
}

@media (max-height: 450px) {
  .overlay {
    overflow-y: auto;
  }

  .overlay-content a {
    font-size: 20px;
  }
}
</style>