<template>
  <div class="home-page">
    <!-- 第一部分：主視覺（初始顯示，2秒後消失） -->
    <Transition name="hero-fade">
      <HeroSection v-if="showHero" />
    </Transition>

    <!-- 第二三四部分：口味選擇（始終顯示，但初始時被 part1 遮蓋） -->
    <FlavorGroups />

    <!-- 旋轉卡片區塊 -->
    <OrbitCards />

    <!-- 產品展示區塊 -->
    <ProductShowcase />

    <!-- 第五部分：優惠活動 -->
    <DiscountSection />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import HeroSection from '@/components/home/HeroSection.vue'
import FlavorGroups from '@/components/home/FlavorGroups.vue'
import OrbitCards from '@/components/home/OrbitCards.vue'
import ProductShowcase from '@/components/home/ProductShowcase.vue'
import DiscountSection from '@/components/home/DiscountSection.vue'

const showHero = ref(true)

onMounted(() => {
  // 2 秒後，part1 開始消失
  setTimeout(() => {
    showHero.value = false
  }, 2000)
})
</script>

<style scoped>
.home-page {
  width: 100%;
  overflow-x: hidden;
  position: relative;
  min-height: 100vh;
}

/* Hero 淡出動畫 */
.hero-fade-enter-active {
  transition: opacity 0.5s ease, z-index 0.5s ease;
}

.hero-fade-leave-active {
  transition: opacity 0.5s ease, z-index 0.5s ease;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 1;
  pointer-events: none;
}

.hero-fade-enter-from,
.hero-fade-leave-to {
  opacity: 0;
  z-index: 1;
}

.hero-fade-enter-to,
.hero-fade-leave-from {
  opacity: 1;
  z-index: 1000;
}

</style>
