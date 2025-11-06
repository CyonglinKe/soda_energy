<template>
  <div class="sect5">
    <div class="part5">
      <div class="discount text-shadow">
        <h2 id="bent1" class="text-34">歡慶聖誕節</h2>
        <h3 class="text-34" id="bent2" style="letter-spacing: 0.05em;">即日起-12/31</h3>
        <b style="color: red; font-size: 24px; margin-top: 10%;">
          全面<span style="font-size: 64px;">88</span>折
        </b>
      </div>

      <div class="discount text-shadow">
        <h2 class="text-34 marginTop">新朋友限定</h2>
        <img class="marginDown" src="/images/discount.png" alt="discount">
      </div>

      <div class="discount text-shadow">
        <h2 class="text-34 marginTop">全館滿額再折</h2>
        <div class="coupon marginDown">
          <p class="text-14 margin-top" style="color: black; font-weight: bold;">
            滿2500元<span style="color: red;">再折200元</span>
          </p>
          <div class="coupon-input" style="margin-top: 3vw;">
            <p class="text-14" style="color:black; font-weight: bold;">
              請輸入折扣碼：SODA200
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, nextTick } from 'vue'

onMounted(async () => {
  await nextTick()
  // 如果需要的話，可以在這裡初始化彎曲字體效果
  // 需要載入 jquery.arctext.js 或使用 CSS 替代
})
</script>

<style scoped>
.sect5 {
  background-color: #f6f884;
  display: flex;
  height: 50vh;
  justify-content: center;
  margin-top: 0;
}

.part5 {
  width: 100%;
  height: 50vh;
  display: flex;
  justify-content: center;
  color: #fff;
  text-align: center;
  letter-spacing: 0.3em;
  margin-top: 0;
}

.part5 .text-34 {
  font-size: 34px;
  letter-spacing: 0.02em;
}

.part5 .text-14 {
  font-size: 14px;
}

.text-shadow {
  text-shadow: 1px 1px #000, 1px -1px #000,
    -1px 1px #000, -1px -1px #000;
}

.discount {
  width: 30%;
  background-color: #f5cb11;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2vw;
  padding: 2vw;
  border-radius: 20px;
}

.discount img {
  width: 10vw;
  object-fit: contain;
}

.coupon {
  background-color: #fff;
  max-width: 80%;
  margin: 0 auto;
}

.marginTop {
  margin-top: 1vw;
}

.marginDown {
  margin-top: 3vw;
}

.margin-top {
  margin-top: 1vw;
}

@media screen and (max-width: 640px) {
  .sect5 {
    height: 100vh;
  }

  .part5 {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .discount {
    padding-top: 7vh;
    height: 50vh;
    margin: 2vw;
  }

  .discount img {
    width: 30vw;
  }

  .part5 .text-34 {
    font-size: 32px;
  }

  .part5 .text-14 {
    font-size: 16px;
  }

  .discount {
    width: 50%;
  }

  .marginDown {
    margin-top: 4vw;
  }
}
</style>

