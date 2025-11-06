<template>
  <div class="product">
    <div 
      class="soda sodaGreen"
      @mouseenter="showActions(1)"
      @mouseleave="hideActions(1)"
    >
      <h2>檸檬能量飲</h2>
      <div class="price">
        <p>4 X 355ml</p>
        <p>$199</p>
        <p>12 X 355ml</p>
        <p>$499</p>
      </div>
      <img 
        class="character char-left" 
        id="photo1" 
        src="/images/product/soda1.png" 
        alt="Lemon soda 1"
      >
      <img 
        class="character char-center" 
        src="/images/product/soda1_2.png" 
        alt="Lemon soda 2"
      >
      <img 
        class="character char-right" 
        src="/images/product/soda1_3.png" 
        alt="Lemon soda 3"
      >
      <nav class="show" :class="{ visible: visibleActions === 1 }">
        <a href="javascript:void(0);" @click.prevent="addToFavorites(1, '檸檬能量飲', '6')">
          <img src="/images/product/show1.png" alt="Add to favorites">
        </a>
        <a href="javascript:void(0);" @click.prevent="addToCart(1, '檸檬能量飲', '6', 1)">
          <img src="/images/product/show2.png" alt="Add to cart">
        </a>
        <router-link to="/products">
          <img src="/images/product/show3.png" alt="View details">
        </router-link>
      </nav>
      <div class="coverBlack" :class="{ visible: visibleActions === 1 }"></div>
    </div>

    <div 
      class="soda sodaPink"
      @mouseenter="showActions(2)"
      @mouseleave="hideActions(2)"
    >
      <h2>草莓能量飲</h2>
      <div class="price">
        <p>4 X 355ml</p>
        <p>$199</p>
        <p>12 X 355ml</p>
        <p>$499</p>
      </div>
      <img 
        class="character char-left" 
        src="/images/product/soda2.png" 
        alt="Strawberry soda 1"
      >
      <img 
        class="character char-center" 
        src="/images/product/soda2_2.png" 
        alt="Strawberry soda 2"
      >
      <img 
        class="character char-right" 
        src="/images/product/soda2_3.png" 
        alt="Strawberry soda 3"
      >
      <nav class="show" :class="{ visible: visibleActions === 2 }">
        <a href="javascript:void(0);" @click.prevent="addToFavorites(5, '草莓能量飲', '6')">
          <img src="/images/product/show1.png" alt="Add to favorites">
        </a>
        <a href="javascript:void(0);" @click.prevent="addToCart(5, '草莓能量飲', '6', 1)">
          <img src="/images/product/show2.png" alt="Add to cart">
        </a>
        <router-link to="/products">
          <img src="/images/product/show3.png" alt="View details">
        </router-link>
      </nav>
      <div class="coverBlack" :class="{ visible: visibleActions === 2 }"></div>
    </div>

    <div 
      class="soda sodaPurple"
      @mouseenter="showActions(3)"
      @mouseleave="hideActions(3)"
    >
      <h2>葡萄能量飲</h2>
      <div class="price">
        <p>4 X 355ml</p>
        <p>$199</p>
        <p>12 X 355ml</p>
        <p>$499</p>
      </div>
      <img 
        class="character char-left" 
        src="/images/product/soda3.png" 
        alt="Grape soda 1"
      >
      <img 
        class="character char-center" 
        src="/images/product/soda3_2.png" 
        alt="Grape soda 2"
      >
      <img 
        class="character char-right" 
        src="/images/product/soda3_3.png" 
        alt="Grape soda 3"
      >
      <nav class="show" :class="{ visible: visibleActions === 3 }">
        <a href="javascript:void(0);" @click.prevent="addToFavorites(3, '葡萄能量飲', '6')">
          <img src="/images/product/show1.png" alt="Add to favorites">
        </a>
        <a href="javascript:void(0);" @click.prevent="addToCart(3, '葡萄能量飲', '6', 1)">
          <img src="/images/product/show2.png" alt="Add to cart">
        </a>
        <router-link to="/products">
          <img src="/images/product/show3.png" alt="View details">
        </router-link>
      </nav>
      <div class="coverBlack" :class="{ visible: visibleActions === 3 }"></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const visibleActions = ref(0)

function showActions(index) {
  visibleActions.value = index
}

function hideActions(index) {
  visibleActions.value = 0
}

async function addToCart(productId, name, size, quantity) {
  await cartStore.addToCart({
    id: productId,
    name: name,
    size: size,
    quantity: quantity,
    price: size === '6' ? 199 : 499,
    imageUrl: getProductImage(name)
  })
  
  // 打開購物車並對焦到剛加入的商品
  if (window.openCart) {
    window.openCart(productId) // 傳入商品 ID 以便對焦
  }
}

async function addToFavorites(productId, name, size) {
  let favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  
  // 檢查是否已存在
  const exists = favorites.some(item => item.productId === productId && item.size === size)
  if (exists) {
    // 如果已存在，打開購物車並切換到我的最愛
    if (window.openCart) {
      window.openCart()
      // 需要切換到 favorite tab，但這需要 ShoppingCart 組件支援
    }
    return
  }
  
  favorites.push({
    productId: productId,
    name: name,
    size: size,
    qty: 1,
    price: size === '6' ? 199 : 499,
    imageUrl: getProductImage(name)
  })
  
  localStorage.setItem('favorites', JSON.stringify(favorites))
  
  // 打開購物車
  if (window.openCart) {
    window.openCart()
  }
}

function getProductImage(name) {
  const imageMap = {
    '檸檬能量飲': '/images/lemon-lime_mockup.png',
    '葡萄能量飲': '/images/grape_mockup.png',
    '草莓能量飲': '/images/strawberry-lemonade_mockup.png'
  }
  return imageMap[name] || '/images/lemon-lime_mockup.png'
}
</script>

<style scoped>
.product {
  width: 100vw;
  height: 100vh;
  display: flex;
}

.soda {
  flex: 1;
  height: 100vh;
  position: relative;
}

.soda.sodaGreen {
  background-color: #2BAD2F;
}

.soda.sodaPink {
  background-color: #FE2D7E;
}

.soda.sodaPurple {
  background-color: #D5A5E6;
}

.product h2 {
  margin-top: 4.63vh;
  font-size: 2.4vw;
  color: aliceblue;
  text-align: center;
}

.product .price {
  width: 15.63vw;
  display: flex;
  flex-wrap: wrap;
  padding-top: 0.93vh;
  font-size: 1.04vw;
  line-height: 1.8;
  margin: auto;
}

.product .price p {
  width: 50%;
  box-sizing: border-box;
  color: aliceblue;
  text-align: center;
}

.character {
  position: absolute;
}

#photo1 {
  top: 12vh;
  left: 0%;
}

.char-left {
  top: 20vh;
  left: -3%;
  width: 60%;
  height: auto;
}

.char-center {
  bottom: 5vh;
  left: 28%;
  width: 45%;
  height: auto;
}

.char-right {
  bottom: 3vh;
  right: 5%;
  width: 25%;
  height: auto;
}

.soda .show {
  width: 100%;
  text-align: center;
  justify-content: center;
  position: absolute;
  top: 47.59vh;
  display: none;
  z-index: 11;
}

.soda .show.visible {
  display: block;
}

.show a {
  text-decoration: none;
  padding: 0.5vw;
}

.coverBlack {
  width: 100%;
  height: 100%;
  background-color: rgba(128, 128, 128, 0.6);
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  display: none;
  transition: opacity 0.3s ease;
}

.coverBlack.visible {
  display: block;
}

@media screen and (max-width: 640px) {
  .product {
    flex-direction: column;
    height: auto;
    width: 100vw;
  }

  .soda {
    width: 100vw;
    min-height: 100vh;
  }

  .product h2 {
    margin-top: 4vh;
    font-size: 6vw;
    text-align: center;
  }

  .product .price {
    width: 85vw;
    font-size: 4.5vw;
    padding-top: 2vh;
    max-width: 400px;
  }

  .product .price p {
    padding: 0.5vh 0;
  }

  .character {
    width: 100%;
  }

  .char-left {
    top: 24vh;
    left: 32%;
    transform: translateX(-50%);
    width: 75vw;
    max-width: 280px;
  }

  .char-center {
    bottom: 15vh;
    left: 38%;
    width: 38vw;
    max-width: 150px;
  }

  .char-right {
    bottom: 3vh;
    right: 3%;
    width: 30vw;
    max-width: 150px;
  }

  #photo1 {
    top: 15vh;
    left: 40%;
    transform: translateX(-50%);
    width: 75vw;
    max-width: 280px;
  }

  .soda .show {
    width: 100%;
    top: 40vh;
    display: block;
  }

  .show a {
    font-size: 4vw;
    display: inline-block;
  }

  .coverBlack {
    display: none;
  }
}
</style>

