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
import { useCartStore } from '@/stores/cart'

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
  // 將 size 從 "6 x 355ml" 轉換為 "6"
  const sizeNumber = props.product.size.split(' ')[0]
  
  // 從 localStorage 讀取現有的收藏列表
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  
  // 檢查是否已經存在相同商品
  const existingItem = favorites.find(
    item => item.productId === props.product.id && item.size === sizeNumber
  )
  
  if (existingItem) {
    // 如果已存在，則增加數量
    existingItem.qty = (existingItem.qty || 1) + 1
  } else {
    // 如果不存在，則新增項目
    favorites.push({
      productId: props.product.id,
      name: props.product.name,
      size: sizeNumber,
      price: props.product.price,
      qty: 1,
      quantity: 1,
      imageUrl: props.product.imageUrl
    })
  }
  
  // 保存到 localStorage
  localStorage.setItem('favorites', JSON.stringify(favorites))
  
  // 顯示成功訊息
  alert(`已加入${props.product.name}到我的最愛！`)
}

function addToCart() {
  // 將 size 從 "6 x 355ml" 轉換為 "6"
  const sizeNumber = props.product.size.split(' ')[0]
  
  cartStore.addToCart({
    id: props.product.id,
    name: props.product.name,
    size: sizeNumber, // 使用轉換後的 size
    price: props.product.price,
    quantity: 1,
    imageUrl: props.product.imageUrl
  })
  
  // 打開購物車並對焦到剛加入的商品
  if (window.openCart) {
    window.openCart(props.product.id)
  }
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