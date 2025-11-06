<template>
  <div class="wrap" :style="{ backgroundColor: currentBgColor }">
    <div id="group">
      <!-- group1：檸檬 -->
      <div 
        id="group1" 
        class="flavor-group" 
        :class="{ active: activeGroup === 1 }"
        data-group="1"
      >
        <h2>檸檬</h2>
        <h3>清爽酸甜</h3>
        <p>帶來沁涼暢快的口感</p>

        <div class="lomen1">
          <img src="/images/box1/Lemon1.png" alt="Lemon 1">
        </div>
        <div class="lomen2">
          <img src="/images/box1/Lemon2.png" alt="Lemon 2">
        </div>

        <!-- 罐子動畫 -->
        <div class="canTurn">
          <div class="sodaCan" ref="sodaCan1">
            <div class="can" style="--url: url(/images/box1/lemon.png);"></div>
          </div>
        </div>

        <div class="box1-down">
          <div class="downBg">
            <img src="/images/box1/Lemondown.png" alt="Lemon down">
          </div>
          <nav class="downbtn">
            <div class="btn btn-l rotate-btn" @click="handleRotate(1)">
              檸檬能量飲
            </div>
          </nav>
        </div>
      </div>

      <!-- group2：葡萄 -->
      <div 
        id="group2" 
        class="flavor-group" 
        :class="{ active: activeGroup === 2 }"
        data-group="2"
      >
        <h2>葡萄</h2>
        <h3>飽滿果香</h3>
        <p>氣泡中藏著微醺的浪漫</p>

        <div class="lomen1">
          <img src="/images/box2/Grape1.png" alt="Grape 1">
        </div>
        <div class="lomen2">
          <img src="/images/box2/Grape2.png" alt="Grape 2">
        </div>

        <div class="canTurn">
          <div class="sodaCan" ref="sodaCan2">
            <div class="can" style="--url: url(/images/box2/grape.png);"></div>
          </div>
        </div>

        <div class="box1-down">
          <div class="downBg">
            <img src="/images/box2/Grapedown.png" alt="Grape down">
          </div>
          <nav class="downbtn">
            <div class="btn btn-l rotate-btn" @click="handleRotate(2)">
              葡萄能量飲
            </div>
          </nav>
        </div>
      </div>

      <!-- group3：草莓 -->
      <div 
        id="group3" 
        class="flavor-group" 
        :class="{ active: activeGroup === 3 }"
        data-group="3"
      >
        <h2>草莓</h2>
        <h3>粉嫩香甜</h3>
        <p>每一口都是戀愛的感覺</p>

        <div class="lomen1">
          <img src="/images/box3/strawberry1.png" alt="Strawberry 1">
        </div>
        <div class="lomen2">
          <img src="/images/box3/strawberry2.png" alt="Strawberry 2">
        </div>

        <div class="canTurn">
          <div class="sodaCan" ref="sodaCan3">
            <div class="can" style="--url: url(/images/box3/strawberry.png);"></div>
          </div>
        </div>

        <div class="box1-down">
          <div class="downBg">
            <img src="/images/box3/strawberrydown.png" alt="Strawberry down">
          </div>
          <nav class="downbtn">
            <div class="btn btn-l rotate-btn" @click="handleRotate(3)">
              草莓能量飲
            </div>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useCanRotation } from '@/composables/useCanRotation'

const activeGroup = ref(1)
const { isRotating, rotateCan } = useCanRotation()

// 根據當前 activeGroup 計算背景色
const currentBgColor = computed(() => {
  const colorMap = {
    1: 'var(--product-green-light)', // #2BAD2F
    2: 'var(--product-purple-light)', // #DDA2F2
    3: 'var(--product-pink-light)'   // #FE3489
  }
  return colorMap[activeGroup.value] || colorMap[1]
})

async function handleRotate(groupNum) {
  if (isRotating.value) return
  
  await rotateCan(groupNum, (nextNum) => {
    activeGroup.value = nextNum
  })
}
</script>

<style scoped>
.wrap {
  width: 100vw;
  height: calc(100vh - (80 / 1080 * 100vh));
  margin: auto;
  overflow: hidden;
  transition: background-color 2s ease;
  background-color: var(--product-green-light);
}

h2,
h3,
p {
  color: aliceblue;
  text-align: center;
}

#group {
  width: 300vw;
  height: calc(100vh - (80 / 1080 * 100vh));
  scroll-behavior: smooth;
  display: flex;
}

#group1,
#group2,
#group3 {
  width: 100vw;
  height: calc(100vh - (80 / 1080 * 100vh));
  min-height: calc(100vh - (80 / 1080 * 100vh));
  overflow: visible;
  flex: 0 0 100vw;
  position: relative;
  box-sizing: border-box;
  transition: background-color 2s ease;
}

#group1 {
  background-color: var(--product-green-light);
}

#group2 {
  background-color: var(--product-purple-light);
}

#group3 {
  background-color: var(--product-pink-light);
}

/* 確保背景色過渡在 RWD 模式下也正常 */
@media screen and (max-width: 640px) {
  .wrap {
    transition: background-color 2s ease;
  }
}

#group1 h2,
#group2 h2,
#group3 h2 {
  font-family: "Mogra", system-ui;
  font-weight: 400;
  font-style: normal;
  width: 20vw;
  font-size: 4.5vw;
  position: absolute;
  left: 10vw;
  top: 6vh;
  transform: rotate3d(1, 2, 1, -12deg);
  line-height: 1.2;
}

#group1 h3,
#group2 h3,
#group3 h3 {
  width: 25vw;
  font-weight: 700;
  font-size: 2.8vw;
  position: absolute;
  right: 10vw;
  top: 8vh;
  transform: rotate3d(1, 2, 1, 14deg);
  line-height: 1.3;
}

#group1 p,
#group2 p,
#group3 p {
  width: 20vw;
  font-weight: 700;
  font-size: 1.6vw;
  position: absolute;
  right: 13vw;
  top: 18vh;
  transform: rotate3d(1, 2, 1, 14deg);
  line-height: 1.4;
}

.lomen1,
.lomen2 {
  position: absolute;
}

.lomen1 {
  left: 10vw;
  top: 26vh;
}

.lomen2 {
  left: 68vw;
  bottom: 12vh;
}

/* =============================
   旋轉罐動畫設定
============================= */

.sodaCan {
  width: 10vw;
  height: auto;
  min-height: 23vw;
  position: relative;
  margin: 0 auto;
  margin-top: 18vh;
  margin-bottom: 2vh;
  --left: 0vw;
  transition: 0.7s;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  overflow: visible;
}

.can {
  background:
    var(--url) var(--left) 0,
    url(/images/can.png);
  background-size: auto 100%, auto 100%;
  width: 11.5vw;
  height: 23vw;
  aspect-ratio: 2/4;
  max-height: 45vh;
  background-blend-mode: multiply;
  mask-image: url(/images/can.png);
  mask-size: 100% 100%;
  mask-repeat: no-repeat;
  mask-position: center center;
  transition: 2s;
  pointer-events: none;
  overflow: visible;
}

.sodaCan.rotating .can {
  --left: -52.08vw;
}

.flavor-group {
  display: none;
}

.flavor-group.active {
  display: block;
}

.downBg {
  position: absolute;
  width: 100vw;
  height: 18vh;
  top: 68vh;
  box-sizing: border-box;
}

.downbtn {
  width: 100vw;
  display: flex;
  justify-content: center;
  align-content: center;
  position: absolute;
  top: 70vh;
  z-index: 5;
}

.btn-l {
  background: var(--product-green-mid);
  line-height: 2;
  cursor: pointer;
}

.rotate-btn {
  user-select: none;
}

@media screen and (max-width: 679px) {
  .sodaCan {
    width: 30vw;
  }

  .can {
    width: 25vw;
  }
}

@media screen and (max-width: 640px) {
  .wrap {
    height: calc(100vh - (80 / 569 * 100vh));
    overflow: hidden;
  }

  #group {
    width: 300vw;
    height: calc(100vh - (80 / 569 * 100vh));
    min-height: calc(100vh - (80 / 569 * 100vh));
    display: flex;
    flex-direction: row;
    overflow: hidden;
  }

  #group1,
  #group2,
  #group3 {
    width: 100vw;
    height: calc(100vh - (80 / 569 * 100vh));
    min-height: calc(100vh - (80 / 569 * 100vh));
    overflow: visible;
    flex: 0 0 100vw;
  }

  #group1 h2,
  #group2 h2,
  #group3 h2 {
    width: 100vw;
    font-size: 10vw;
    position: static;
    transform: none;
    margin-top: 0.5vh;
  }

  #group1 h3,
  #group2 h3,
  #group3 h3 {
    width: 100vw;
    font-size: 5vw;
    position: static;
    transform: none;
    margin-top: -1vh;
  }

  #group1 p,
  #group2 p,
  #group3 p {
    width: 100vw;
    font-size: 5vw;
    position: static;
    transform: none;
  }

  .lomen1 img {
    width: 65%;
  }

  .lomen2 img {
    width: 220%;
  }

  .lomen1 {
    left: -45vw;
    top: 18vh;
  }

  .lomen2 {
    left: 65vw;
    bottom: -12vh;
  }

  .sodaCan {
    width: 30vw;
    height: auto;
    min-height: 100vw;
    margin-top: 1vh;
    margin-bottom: 2vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .can {
    width: 25vw;
    height: 50vw;
    aspect-ratio: 2/4;
    max-width: 25vw;
    max-height: 50vw;
    mask-size: 100% 100%;
    mask-repeat: no-repeat;
    mask-position: center center;
    overflow: hidden;
  }

  .sodaCan.rotating .can {
    --left: -450px;
  }

  .downBg {
    display: none;
  }

  .downbtn {
    width: 100vw;
    top: 66vh;
    z-index: 5;
  }

  .btn-l {
    width: 70%;
    padding: 0;
    height: 12vh;
    line-height: 12.5vh;
    border-radius: 13.33vw;
    font-size: 10vw;
  }
}
</style>

