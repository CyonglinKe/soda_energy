<template>
  <div 
    class="orbit-container" 
    id="orbit-container"
    :style="{ backgroundColor: backgroundColor }"
  >
    <!-- 軌道路徑 -->
    <div class="orbit-path"></div>
    
    <!-- 圓形背景 - 這個會轉動 -->
    <div class="circle-background" id="circle-background">
      <!-- 卡片 1 -->
      <div class="boxBody1">
        <div class="contentBg">
          <div class="contentTitle">
            <h2>檸檬</h2>
            <h2>X</h2>
            <h2>振宇</h2>
          </div>
          <div class="contentMain">
            <p>檸檬:清爽酸甜,一口喚醒夏日活力。振宇:充滿活力的小隊長,總是帶著自信的笑容,用勇氣帶領朋友們迎接挑戰。</p>
          </div>
        </div>
        <img src="/images/box1/candown1.png" alt="Lemon can">
      </div>

      <!-- 卡片 2 -->
      <div class="boxBody2">
        <div class="contentBg">
          <div class="contentTitle">
            <h2>葡萄</h2>
            <h2>X</h2>
            <h2>神秘</h2>
          </div>
          <div class="contentMain">
            <p>葡萄:飽滿果香,氣泡中藏著微醺的浪漫。神秘:總是隱藏在面紗後,帶著神秘氣息,沒人能完全看透他。</p>
          </div>
        </div>
        <img src="/images/box2/candown2.png" alt="Grape can">
      </div>

      <!-- 卡片 3 -->
      <div class="boxBody3">
        <div class="contentBg">
          <div class="contentTitle">
            <h2>草莓</h2>
            <h2>X</h2>
            <h2>貝比</h2>
          </div>
          <div class="contentMain">
            <p>草莓:粉嫩香甜,每一口都是戀愛的感覺。貝比:可愛又單純,總是帶來歡笑和溫暖,是大家的小太陽。</p>
          </div>
        </div>
        <img src="/images/box3/candown3.png" alt="Strawberry can">
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCircleRotation } from '@/composables/useCircleRotation'

const { backgroundColor } = useCircleRotation('orbit-container')

onMounted(() => {
  // composable 會在 onMounted 時自動初始化
})
</script>

<style scoped>
.orbit-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: #2BAD2F;
}

.circle-background {
  position: absolute;
  bottom: -40%;
  left: 50%;
  width: min(308.34vw, 250vh);
  height: min(308.34vw, 250vh);
  transform: translate(-50%, 50%);
  transform-origin: center center;
  border-radius: 50%;
  background: #FFF9B9;
  pointer-events: none;
  z-index: 5;
}

.orbit-path {
  position: absolute;
  bottom: 200px;
  left: 50%;
  width: 60vw;
  height: 80vh;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 2;
  opacity: 1;
}

.boxBody1,
.boxBody2,
.boxBody3 {
  width: 25vw;
  height: 56vh;
  position: relative;
  z-index: 9 !important;
}

.boxBody1 img,
.boxBody2 img,
.boxBody3 img {
  width: 50%;
  position: absolute;
  bottom: 0%;
  left: 25%;
  z-index: 10 !important;
}

.boxBody1 {
  top: calc(50% - 67vh);
  left: calc(50% - 0vw);
  transform: translate(-50%, -50%) rotate(0deg) !important;
  opacity: 1 !important;
  visibility: visible !important;
  display: block !important;
}

.boxBody2 {
  top: calc(50% - 55vh);
  left: calc(50% - 38vw);
  transform: translate(-50%, -50%) rotate(-90deg) !important;
  opacity: 1 !important;
  visibility: visible !important;
  display: block !important;
}

.boxBody3 {
  top: calc(50% - 45vh);
  left: calc(50% + 0vh);
  transform: translate(-50%, -50%) rotate(-180deg) !important;
  opacity: 1 !important;
  visibility: visible !important;
  display: block !important;
}

.contentBg {
  width: 320px;
  height: 400px;
}

.contentTitle {
  width: 150%;
  height: 30%;
  border-radius: 15px;
  justify-content: center;
  align-items: center;
}

.contentTitle h2 {
  color: aliceblue;
  margin: 5px;
  padding: 5px 22px;
  float: left;
  line-height: 1.5;
  font-size: 3.5vw;
}

.contentMain {
  width: 150%;
  height: 91%;
  border-radius: 15px;
  color: aliceblue;
}

.contentMain p {
  width: 85%;
  padding: 35px;
  font-size: 1.5vw;
  text-align: justify;
}

.boxBody1 .contentTitle {
  background-color: #1A871D;
}

.boxBody2 .contentTitle {
  background-color: #6B438B;
}

.boxBody3 .contentTitle {
  background-color: #D21670;
}

.boxBody1 .contentMain {
  background-color: #2BAD2F;
}

.boxBody2 .contentMain {
  background-color: #E33DDC;
}

.boxBody3 .contentMain {
  background-color: #FE3489;
}

@media screen and (max-width: 640px) {
  .orbit-container {
    width: 100vw;
    height: 100vh;
  }

  .circle-background {
    bottom: -10%;
    right: -30%;
  }

  .orbit-path {
    width: 360vw;
    height: 350vh;
  }

  .boxBody1,
  .boxBody2,
  .boxBody3 {
    width: 80vw;
    height: 56vh;
    position: relative;
    z-index: 9 !important;
  }

  .boxBody1 img,
  .boxBody2 img,
  .boxBody3 img {
    display: none;
  }

  .boxBody1 {
    top: calc(50% - 47vh);
    left: calc(50% + 1vw);
    transform: translate(-50%, -50%) rotate(0deg) !important;
  }

  .boxBody2 {
    top: calc(50% - 33.5vh);
    left: calc(50% - 72vw);
    transform: translate(-50%, -50%) rotate(-120deg) !important;
  }

  .boxBody3 {
    top: calc(50% - 87vh);
    left: calc(50% + 40vh);
    transform: translate(-50%, -50%) rotate(122deg) !important;
  }

  .contentTitle {
    width: 80%;
    height: 20%;
  }

  .contentTitle h2 {
    margin: 0px;
    padding: 2vh 3.6vw;
    line-height: 1.5;
    font-size: 12vw;
  }

  .contentMain {
    width: 80%;
    height: 60%;
  }

  .contentMain p {
    width: 75%;
    font-size: 5vw;
  }
}
</style>

