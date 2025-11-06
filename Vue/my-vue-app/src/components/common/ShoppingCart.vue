<template>
  <teleport to="body">
    <Transition name="cart-fade">
      <div 
        v-if="isVisible"
        class="shoppingCart" 
        @click="handleBackgroundClick"
      >
        <div class="cart" @click.stop>
        <!-- 標題和 Tab -->
        <div class="cart-title-box">
          <div class="cart-tabs">
            <div 
              class="cart-tab" 
              :class="{ active: activeTab === 'cart' }"
              @click="activeTab = 'cart'"
            >
              <img src="/images/icon/8666616_shopping_cart_icon.svg" alt="購物車" style="width: 30px; height: 30px;">
            </div>
            <div 
              class="cart-tab" 
              :class="{ active: activeTab === 'favorite' }"
              @click="activeTab = 'favorite'"
            >
              <img src="/images/icon/3643770_favorite_heart_like_likes_love_icon.svg" alt="我的最愛" style="width: 30px; height: 30px;">
            </div>
          </div>
          <button class="close-btn" @click="closeCart">
            <img src="/images/icon/211651_close_round_icon.svg" alt="close">
          </button>
        </div>

        <!-- 購物車內容 -->
        <div v-show="activeTab === 'cart'" class="cart-view">
          <div class="cart-items-container">
            <div v-if="cartItems.length === 0" class="empty-cart">
              <p>購物車是空的</p>
            </div>
            
            <div 
              v-for="item in cartItems" 
              :key="`${item.productId}-${item.size}`" 
              class="item-box"
              :data-product-id="item.productId"
              :data-product-size="item.size"
            >
              <!-- 商品圖片 -->
              <div class="cart-item-img" :style="{ backgroundColor: getProductBg(item.name) }">
                <h2>{{ extractSizeNumber(item.size) }}</h2>
                <img :src="item.imageUrl || getProductImage(item.name)" :alt="item.name">
              </div>

              <!-- 商品資訊 -->
              <div class="cart-item-info">
                <!-- 選擇器和關閉按鈕 -->
                <div class="cart-item-sel-box">
                  <div class="cart-item-form-box">
                    <select 
                      v-model="item.name" 
                      @change="updateCartItem(item, 'name')"
                      class="sel-opt cart-item-name"
                    >
                      <option v-for="name in productNames" :key="name" :value="name">
                        {{ name }}
                      </option>
                    </select>
                    <select 
                      v-model="item.size" 
                      @change="updateCartItem(item, 'size')"
                      class="sel-opt cart-item-size"
                    >
                      <option v-for="size in getSizesForProduct(item.name)" :key="size" :value="size">
                        {{ extractSizeNumber(size) }}
                      </option>
                    </select>
                  </div>
                  <button class="close-btn item-close-btn" @click="removeItem(item.productId)">
                    <img src="/images/icon/211651_close_round_icon.svg" alt="remove">
                  </button>
                </div>

                <!-- 數量控制 -->
                <div class="cart-item-cout">
                  <ul>
                    <li class="cout-btn subtraction" @click="decreaseQty(item)">
                      <img src="/images/icon/211863_minus_round_icon.svg" alt="-">
                    </li>
                    <li>
                      <input 
                        type="number" 
                        v-model.number="item.qty" 
                        @change="updateCartItem(item, 'qty')"
                        class="cart-item-nmb" 
                        min="0"
                      >
                    </li>
                    <li class="cout-btn Addition" @click="increaseQty(item)">
                      <img src="/images/icon/211877_plus_round_icon.svg" alt="+">
                    </li>
                  </ul>
                  <div class="cart-item-sum">
                    $<span class="cart-item-price">{{ item.price }}</span> x
                    <span class="cart-item-qty-display">{{ item.qty }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 小計和結帳按鈕 -->
          <div class="cart-footer">
            <div class="subtotal">
              <p>小計</p>
              <div class="subtotal-sum">${{ subtotal }}</div>
            </div>
            <button class="btn btn-l payment-btn" @click="goToCheckout">
              結帳
            </button>
          </div>
        </div>

        <!-- 我的最愛內容 -->
        <div v-show="activeTab === 'favorite'" class="cart-view">
          <div class="cart-items-container">
            <div v-if="favoriteItems.length === 0" class="empty-cart">
              <p>目前沒有最愛商品</p>
            </div>

            <div 
              v-for="item in favoriteItems" 
              :key="item.productId" 
              class="item-box favorite-item"
            >
              <!-- 商品圖片 -->
              <div class="cart-item-img" :style="{ backgroundColor: getProductBg(item.name) }">
                <h2>{{ extractSizeNumber(item.size) }}</h2>
                <img :src="item.imageUrl || getProductImage(item.name)" :alt="item.name">
              </div>

              <!-- 商品資訊 -->
              <div class="cart-item-info">
                <div class="cart-item-sel-box">
                  <div class="cart-item-form-box">
                    <select 
                      v-model="item.name" 
                      @change="updateFavoriteItem(item)"
                      class="sel-opt cart-item-name"
                    >
                      <option v-for="name in productNames" :key="name" :value="name">
                        {{ name }}
                      </option>
                    </select>
                    <select 
                      v-model="item.size" 
                      @change="updateFavoriteItem(item)"
                      class="sel-opt cart-item-size"
                    >
                      <option v-for="size in getSizesForProduct(item.name)" :key="size" :value="size">
                        {{ extractSizeNumber(size) }}
                      </option>
                    </select>
                  </div>
                  <button class="close-btn item-close-btn" @click="removeFavoriteItem(item.productId, item.size)">
                    <img src="/images/icon/211651_close_round_icon.svg" alt="remove">
                  </button>
                </div>

                <!-- 數量控制 -->
                <div class="cart-item-cout-box">
                  <div class="cart-item-cout">
                    <ul>
                      <li class="cout-btn subtraction" @click="decreaseFavoriteQty(item)">
                        <img src="/images/icon/211863_minus_round_icon.svg" alt="-">
                      </li>
                      <li>
                        <input 
                          type="number" 
                          v-model.number="item.qty" 
                          @change="updateFavoriteItem(item)"
                          class="cart-item-nmb" 
                          min="1"
                        >
                      </li>
                      <li class="cout-btn Addition" @click="increaseFavoriteQty(item)">
                        <img src="/images/icon/211877_plus_round_icon.svg" alt="+">
                      </li>
                    </ul>
                    <div class="cart-item-sum">
                      $<span class="cart-item-price">{{ item.price }}</span> x
                      <span class="cart-item-qty-display">{{ item.qty }}</span>
                    </div>
                  </div>
                  <button class="btn-s add-to-cart-from-fav" @click="addFavoriteToCart(item)">
                    加入購物車
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="favorite-info">
            <p>點擊「加入購物車」按鈕將商品加入購物車</p>
          </div>
        </div>
      </div>
    </div>
      </Transition>
  </teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useProductStore } from '@/stores/product'

const router = useRouter()
const cartStore = useCartStore()
const productStore = useProductStore()

const isVisible = ref(false)
const activeTab = ref('cart')
const cartItems = ref([])
const favoriteItems = ref([])
const productNames = ref(['檸檬能量飲', '葡萄能量飲', '草莓能量飲'])
const highlightedProductId = ref(null) // 記錄要對焦的商品 ID

// 初始化資料
function initData() {
  loadCartItems()
  loadFavoriteItems()
}

// 載入購物車項目
function loadCartItems() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  cartItems.value = cart.map((item, index) => {
    // 確保 qty 有預設值
    const qty = item.qty || item.quantity || 1
    
    // 確保 size 有預設值（第一個規格）
    let size = item.size
    if (!size) {
      const sizes = getSizesForProduct(item.name)
      size = sizes && sizes.length > 0 ? sizes[0] : '6'
    }
    
    return {
      ...item,
      qty: qty,
      size: size,
      quantity: qty,
      cartItemId: item.cartItemId || `${item.productId}-${size}-${index}` // 唯一識別碼
    }
  })
}

// 載入我的最愛項目
function loadFavoriteItems() {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  favoriteItems.value = favorites.map(item => {
    // 確保 qty 有預設值
    const qty = item.qty || 1
    
    // 確保 size 有預設值（第一個規格）
    let size = item.size
    if (!size) {
      const sizes = getSizesForProduct(item.name)
      size = sizes && sizes.length > 0 ? sizes[0] : '6'
    }
    
    return {
      ...item,
      qty: qty,
      size: size,
      quantity: qty
    }
  })
}

// 關閉購物車
function closeCart() {
  isVisible.value = false
}

// 背景點擊關閉
function handleBackgroundClick(e) {
  if (e.target.classList.contains('shoppingCart')) {
    closeCart()
  }
}

// 開啟購物車（可選：傳入要對焦的商品 ID）
function openCart(productId = null) {
  initData()
  isVisible.value = true
  activeTab.value = 'cart'
  
  // 如果有指定商品 ID，延遲對焦到該商品
  if (productId) {
    highlightedProductId.value = productId
    setTimeout(() => {
      focusOnProduct(productId)
    }, 350)
  }
}

// 對焦到指定商品
function focusOnProduct(productId) {
  if (!productId) return
  
  // 使用 nextTick 確保 DOM 已更新
  nextTick(() => {
    // 嘗試多種選擇器來找到商品（考慮可能的商品合併情況）
    const selectors = [
      `.item-box[data-product-id="${productId}"]`,
      `.item-box[data-productid="${productId}"]`,
      `[data-product-id="${productId}"]`,
      `.cart-items-container .item-box[data-product-id="${productId}"]`
    ]
    
    let targetItem = null
    for (const selector of selectors) {
      targetItem = document.querySelector(selector)
      if (targetItem) break
    }
    
    // 如果還是找不到，嘗試在購物車容器內查找
    if (!targetItem) {
      const cartContainer = document.querySelector('.cart-items-container')
      if (cartContainer) {
        const allItems = cartContainer.querySelectorAll('.item-box')
        for (const item of allItems) {
          const itemProductId = item.getAttribute('data-product-id') || 
                               item.getAttribute('data-productid')
          if (itemProductId && parseInt(itemProductId) === parseInt(productId)) {
            targetItem = item
            break
          }
        }
      }
    }
    
    if (targetItem) {
      // 滾動到商品位置
      targetItem.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
      
      // 添加閃爍效果突出顯示
      targetItem.style.transition = 'background-color 0.5s ease'
      targetItem.style.backgroundColor = 'rgba(255, 200, 124, 0.2)'
      
      setTimeout(() => {
        if (targetItem) {
          targetItem.style.backgroundColor = ''
        }
        highlightedProductId.value = null
      }, 1500)
    } else {
      console.warn(`找不到商品 ID ${productId} 的購物車項目`)
      highlightedProductId.value = null
    }
  })
}

// 數量增加
function increaseQty(item) {
  item.qty = (item.qty || 0) + 1
  updateCartItem(item, 'qty')
}

// 數量減少
function decreaseQty(item) {
  if (item.qty > 0) {
    item.qty--
    updateCartItem(item, 'qty')
  }
}

// 移除項目
function removeItem(productId, size) {
  cartStore.removeFromCart(productId, size)
  // 移除 store 項目後會觸發 watch，自動重新載入
}

// 更新購物車項目
function updateCartItem(item, field) {
  if (field === 'qty' && item.qty <= 0) {
    removeItem(item.productId, item.size)
    return
  }
  
  // 找到對應的 store 項目並更新（使用 productId + size 來精確匹配）
  const storeItem = cartStore.items.find(i => i.productId === item.productId && i.size === item.size)
  
  // 如果是變更商品名稱，直接更新 item 的圖片（不管是否找到 storeItem）
  if (field === 'name') {
    item.imageUrl = getProductImage(item.name)
    
    // 當商品名稱改變時，確保 size 符合新商品的規格
    const sizes = getSizesForProduct(item.name)
    if (!sizes.includes(item.size)) {
      item.size = sizes[0] || '6'
    }
  }
  
  if (storeItem) {
    if (field === 'qty') {
      storeItem.quantity = item.qty
      cartStore.updateQuantity(item.productId, item.qty, item.size)
    } else if (field === 'name') {
      // 更新 store 中的商品資訊
      storeItem.name = item.name
      storeItem.imageUrl = item.imageUrl
      storeItem.size = item.size
      cartStore.saveToLocalStorage()
    } else if (field === 'size') {
      storeItem.size = item.size
      cartStore.saveToLocalStorage()
    }
  }
}

// 我的最愛的數量控制
function increaseFavoriteQty(item) {
  item.qty++
  updateFavoriteItem(item)
}

function decreaseFavoriteQty(item) {
  if (item.qty > 1) {
    item.qty--
    updateFavoriteItem(item)
  }
}

function removeFavoriteItem(productId, size) {
  let favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  if (size) {
    // 如果提供 size，則精確匹配 productId + size
    favorites = favorites.filter(item => !(item.productId === productId && item.size === size))
  } else {
    // 如果沒有提供 size，則移除第一個匹配的項目
    favorites = favorites.filter(item => item.productId !== productId)
  }
  localStorage.setItem('favorites', JSON.stringify(favorites))
  loadFavoriteItems()
}

function updateFavoriteItem(item) {
  let favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  // 使用 productId + size 來精確匹配
  const index = favorites.findIndex(f => f.productId === item.productId && f.size === item.size)
  if (index !== -1) {
    // 如果商品名稱改變了，更新圖片
    if (favorites[index].name !== item.name) {
      item.imageUrl = getProductImage(item.name)
    }
    favorites[index] = item
    localStorage.setItem('favorites', JSON.stringify(favorites))
    loadFavoriteItems()
  }
}

function addFavoriteToCart(item) {
  cartStore.addToCart({
    id: item.productId,
    name: item.name,
    size: item.size,
    quantity: item.qty,
    price: item.price,
    imageUrl: item.imageUrl
  })
  removeFavoriteItem(item.productId, item.size)
  activeTab.value = 'cart'
  loadCartItems()
  
  // 對焦到剛加入的商品
  setTimeout(() => {
    focusOnProduct(item.productId)
  }, 350)
}

// 結帳
function goToCheckout() {
  if (cartItems.value.length === 0) {
    alert('購物車是空的，請先加入商品！')
    return
  }
  closeCart()
  router.push('/checkout')
}

// 商品背景顏色
function getProductBg(name) {
  const bgMap = {
    '檸檬能量飲': 'var(--product-green-mid)',
    '葡萄能量飲': 'var(--product-purple-mid)',
    '草莓能量飲': 'var(--product-pink-mid)'
  }
  return bgMap[name] || 'var(--main-gray-light)'
}

// 商品圖片
function getProductImage(name) {
  const imageMap = {
    '檸檬能量飲': '/images/lemon-lime_mockup.png',
    '葡萄能量飲': '/images/grape_mockup.png',
    '草莓能量飲': '/images/strawberry-lemonade_mockup.png'
  }
  return imageMap[name] || '/images/lemon-lime_mockup.png'
}

// 提取規格數字
function extractSizeNumber(size) {
  const str = String(size)
  const match = str.match(/^(\d{1,2})/)
  return match ? match[1] : str
}

// 獲取商品的規格列表
function getSizesForProduct(name) {
  // TODO: 從 API 獲取，目前先用假資料
  return ['6', '24']
}

// 小計
const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0)
})

// 監聽 localStorage 變化
function handleStorageChange(e) {
  if (e.key === 'cart') {
    loadCartItems()
  } else if (e.key === 'favorites') {
    loadFavoriteItems()
  }
}

// ESC 鍵關閉
function handleKeydown(e) {
  if (e.key === 'Escape' && isVisible.value) {
    closeCart()
  }
}

onMounted(() => {
  window.addEventListener('storage', handleStorageChange)
  window.addEventListener('keydown', handleKeydown)
  
  // 暴露全域方法給 Navbar 使用
  window.openCart = openCart
})

onUnmounted(() => {
  window.removeEventListener('storage', handleStorageChange)
  window.removeEventListener('keydown', handleKeydown)
})

// 監聽購物車項目變化（只在項目數量變化時重新載入）
watch(() => cartStore.items.length, () => {
  loadCartItems()
  
  // 如果有待對焦的商品，在資料載入後對焦
  if (highlightedProductId.value && isVisible.value) {
    setTimeout(() => {
      focusOnProduct(highlightedProductId.value)
    }, 200)
  }
})

// 監聽購物車可見性變化，當購物車打開時嘗試對焦
watch(isVisible, (newVal) => {
  if (newVal && highlightedProductId.value) {
    // 購物車剛打開，等待資料載入後對焦
    setTimeout(() => {
      focusOnProduct(highlightedProductId.value)
    }, 350)
  }
})
</script>

<style scoped>
.shoppingCart {
  position: fixed;
  z-index: 99999;
  inset: 0;
  background: var(--product-pink-cover);
  display: flex;
  justify-content: flex-end;
  transition: opacity 0.3s ease;
  opacity: 1;
  width: 100vw;
  height: 100vh;
  font-weight: bold;
}

/* Vue Transition 動畫 */
.cart-fade-enter-active,
.cart-fade-leave-active {
  transition: opacity 0.25s ease;
}

.cart-fade-enter-from,
.cart-fade-leave-to {
  opacity: 0;
}


/* 固定在畫面右邊 */
@media (min-width: 769px) {
  .cart {
    position: fixed;
    right: 90px;
    top: 90px;
    width: 500px;
    padding: 30px;
  }
}

.cart {
  position: fixed;
  background-color: white;
  border-radius: 30px;
  max-height: calc(100vh - 180px);
  transition: opacity .2s ease, transform .2s ease;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.cart-title-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 10px;
  flex-shrink: 0;
}

.cart-view {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.cart-tabs {
  display: flex;
  gap: 20px;
}

.cart-tab {
  padding: 5px 10px;
  opacity: 0.5;
  cursor: pointer;
}

.cart-tab:hover {
  opacity: 0.8;
  border-bottom: 5px dotted var(--light-orange);
}

.cart-tab.active {
  opacity: 1;
  border-bottom: 5px solid var(--light-orange);
}

.close-btn {
  border: 1px solid var(--main-black);
  box-shadow: 0px 1px 2px var(--main-black);
  background-color: var(--light-orange);
  border-radius: 50%;
  height: 50px;
  width: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
}

.close-btn img {
  height: 30px;
  width: 30px;
}

.close-btn:hover {
  transform: translateY(3px);
  box-shadow: 0px 0px 0px #ffffff00;
}

.cart-items-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.cart-items-container::-webkit-scrollbar {
  display: none; /* Chrome, Safari and Opera */
}

.item-box {
  display: flex;
  padding: 30px 0;
  border-bottom: 2px dotted rgba(0, 0, .5);
}

.cart-item-img {
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-radius: 50%;
  font-size: 60px;
  color: white;
  width: 150px;
  height: 150px;
  text-align: center;
}

.cart-item-img img {
  height: 60px;
}

.cart-item-info {
  margin-left: 30px;
  line-height: 2rem;
  width: 50%;
}

.cart-item-sel-box {
  display: flex;
  justify-content: space-between;
}

.cart-item-form-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sel-opt {
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
  outline: none;
  text-align: center;
  text-align-last: center;
  height: 36px;
  width: 130px;
  font-weight: bold;
  padding: 5px 10px;
  background: none;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.sel-opt:hover {
  background-color: var(--product-pink-cover);
}

/* 移除 focus 狀態的預設外框 */
.sel-opt:focus {
  outline: none;
  box-shadow: none;
}

/* 項目名稱 產品項目 */
.cart-item-name {
  font-size: 20px;
}

.item-close-btn {
  box-shadow: none;
  margin-left: 20px;
  font-size: 16px;
  width: 30px;
  height: 30px;
  border: none;
  background-color: transparent;
}

.item-close-btn img {
  opacity: .7;
  height: 16px;
}

.cart-item-cout {
  margin-top: 30px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.cart-item-cout img {
  width: 20px;
  margin-top: 8px;
}

.cart-item-info li {
  text-align: center;
  width: 100%;
}

/* 隱藏數字輸入框右側的上下箭頭 */
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
}

input[type=number]:focus {
  outline: none;
  box-shadow: none;
  border-color: inherit;
}

input[type=number]:hover {
  border-color: inherit;
}

.cart-item-info ul {
  width: 130px;
  display: flex;
  border: 1px solid #000;
  border-radius: 5px;
  justify-content: space-around;
}

.cout-btn {
  cursor: pointer;
}

.cout-btn:hover {
  background: var(--product-pink-cover);
}

.cart-item-nmb {
  height: 90%;
  width: 30px;
  font-size: 16px;
  text-align: center;
  border: none;
  background-color: transparent;
}

.cart-item-cout-box {
  margin-top: 20px;
}

.add-to-cart-from-fav {
  width: 100%;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border-radius: 10px;
  border: 2px solid var(--light-orange);
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 10px;
}

.add-to-cart-from-fav:hover {
  background: var(--light-orange);
}

.empty-cart {
  text-align: center;
  padding: 40px;
  color: var(--main-gray);
}

.cart-footer {
  margin-top: auto;
  padding-top: 20px;
  flex-shrink: 0;
  border-top: 2px solid rgba(0, 0, 0, 0.1);
}

.subtotal {
  font-size: 20px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.subtotal p {
  color: #000;
}

.payment-btn {
  width: 100%;
  background-color: var(--light-orange);
}

.favorite-info {
  text-align: center;
  color: var(--main-gray);
  font-size: 14px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .cart {
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    padding: 20px;
    border-radius: 0;
    max-height: 100vh;
  }

  .item-box {
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }

  .cart-item-img {
    width: 100px;
    height: 100px;
    font-size: 36px;
    margin: 0 auto;
  }

  .cart-item-info {
    margin-left: 0;
    width: 100%;
    margin: 16px auto 0;
  }

  .subtotal {
    width: 80%;
    margin: auto;
  }
}
</style>

