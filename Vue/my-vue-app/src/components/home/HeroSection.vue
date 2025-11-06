<template>
  <div class="part1">
    <div class="sec1">
      <!-- 主視覺圖片 -->
      <img 
        src="/images/soda_title_big.png" 
        alt="SODA" 
        class="soda-title-big scale-in-center1"
      >
      <img 
        src="/images/Union.png" 
        alt="X" 
        class="union scale-in-center2"
      >
      <img 
        src="/images/saja.png" 
        alt="SAJA" 
        class="saja scale-in-center3"
      >
      <img 
        src="/images/boys.png" 
        alt="BOYS" 
        class="boys scale-in-center4"
      >

      <!-- 星星動畫 -->
      <img 
        v-for="star in stars" 
        :key="star.id"
        :src="`/images/Star ${star.id}.png`" 
        :class="['star', `star${star.id}`, star.reverse ? 'reverse' : '']" 
        :alt="`Star ${star.id}`"
      >
    </div>
  </div>
</template>

<script setup>
const stars = [
  { id: 1, reverse: false },
  { id: 2, reverse: true },
  { id: 3, reverse: false },
  { id: 4, reverse: true },
  { id: 5, reverse: false }
]
</script>

<style scoped>
.part1 {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: #FEE832;
  min-height: 100vh;
  z-index: 1000;
}

.sec1 {
  margin: 0;
  font-family: "Poppins", sans-serif;
  background-color: #FEE832;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100vh;
}

/* ======== 星星動畫 ======== */
@keyframes floatStar {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-1vw) rotate(10deg);
  }
  100% {
    transform: translateY(0) rotate(0deg);
  }
}

@keyframes floatStarReverse {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(1vw) rotate(-10deg);
  }
  100% {
    transform: translateY(0) rotate(0deg);
  }
}

.star {
  position: absolute;
  width: 8vw;
  animation: floatStar 4s ease-in-out infinite;
}

.star.reverse {
  animation: floatStarReverse 5s ease-in-out infinite;
}

/* ======== 主視覺圖片 ======== */
.soda-title-big {
  position: absolute;
  top: 7vw;
  left: 33vw;
  width: 38vw;
}

.union {
  position: absolute;
  top: 20vw;
  left: 48vw;
  width: 8vw;
}

.saja {
  position: absolute;
  top: 27vw;
  left: 18vw;
  width: 30vw;
}

.boys {
  position: absolute;
  top: 28vw;
  left: 50vw;
  width: 30vw;
}

/* 星星分布位置 */
.star1 {
  top: 12vw;
  left: 8vw;
  width: 8vw;
}

.star2 {
  top: 11vw;
  right: 14vw;
  width: 8vw;
}

.star3 {
  top: 30vw;
  left: 5vw;
  width: 8vw;
}

.star4 {
  top: 20vw;
  left: 18vw;
  width: 8vw;
}

.star5 {
  top: 40vw;
  right: 15vw;
  width: 8vw;
}

.scale-in-center1 {
  animation: scale-in-center 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

.scale-in-center2 {
  animation: scale-in-center 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

.scale-in-center3 {
  animation: scale-in-center 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

.scale-in-center4 {
  animation: scale-in-center 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

@keyframes scale-in-center {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@media screen and (max-width: 1120px) {
  .part1 {
    width: 100%;
    height: 60%;
  }
}

@media screen and (max-width: 640px) {
  .part1 {
    width: 100%;
    height: 60vh;
    min-height: 800px;
  }

  .soda-title-big {
    position: absolute;
    top: 20vw;
    left: 16vw;
    width: 70vw;
  }

  .union {
    position: absolute;
    top: 50vw;
    left: 42vw;
    width: 16vw;
  }

  .saja {
    position: absolute;
    top: 75vw;
    left: 0vw;
    width: 55vw;
    rotate: -5deg;
  }

  .boys {
    position: absolute;
    top: 105vw;
    left: 37vw;
    width: 55vw;
    rotate: 2deg;
  }

  .star1 {
    top: 8vw;
    left: 4vw;
    width: 15vw;
  }

  .star2 {
    top: 40vw;
    left: 70vw;
    width: 15vw;
  }

  .star3 {
    top: 60vw;
    left: 29vw;
    width: 15vw;
  }

  .star4 {
    top: 80vw;
    left: 75vw;
    width: 15vw;
  }

  .star5 {
    top: 115vw;
    left: 0vw;
    width: 15vw;
  }
}
</style>

