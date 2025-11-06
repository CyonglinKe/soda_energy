<script setup>
import { ref, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Navbar from './components/common/Navbar.vue'
import Footer from './components/common/Footer.vue'
import ShoppingCart from './components/common/ShoppingCart.vue'

const showNavbar = ref(false)

onMounted(() => {
  // 2 秒後顯示 navbar（與 part1 消失同步）
  setTimeout(() => {
    showNavbar.value = true
  }, 2000)
})
</script>

<template>
  <div id="app">
    <Transition name="navbar-fade">
      <Navbar v-if="showNavbar" />
    </Transition>
    <main>
      <RouterView />
    </main>
    <Footer v-if="showNavbar" />
    <ShoppingCart />
  </div>
</template>

<style>
/* 全局樣式 */
html,
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  width: 100%;
}

/* Navbar 淡入動畫 */
.navbar-fade-enter-active {
  transition: opacity 0.5s ease;
}

.navbar-fade-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.navbar-fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>
