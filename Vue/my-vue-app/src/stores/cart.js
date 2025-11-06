import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 狀態
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

  // 計算屬性
  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  // Actions
  function addToCart(product) {
    const existingItem = items.value.find(
      item => item.productId === product.id && item.size === product.size
    )

    if (existingItem) {
      existingItem.quantity += product.quantity
    } else {
      items.value.push({
        productId: product.id,
        name: product.name,
        size: product.size,
        price: product.price,
        quantity: product.quantity,
        imageUrl: product.imageUrl
      })
    }

    saveToLocalStorage()
  }

  function removeFromCart(productId, size) {
    if (size) {
      // 如果提供 size，則精確匹配 productId + size
      items.value = items.value.filter(item => !(item.productId === productId && item.size === size))
    } else {
      // 如果沒有提供 size，則移除第一個匹配的項目（向後兼容）
      items.value = items.value.filter(item => item.productId !== productId)
    }
    saveToLocalStorage()
  }

  function updateQuantity(productId, quantity, size) {
    const item = size 
      ? items.value.find(item => item.productId === productId && item.size === size)
      : items.value.find(item => item.productId === productId)
    
    if (item) {
      item.quantity = quantity
      if (quantity <= 0) {
        removeFromCart(productId, size)
      }
    }
    saveToLocalStorage()
  }

  function clearCart() {
    items.value = []
    saveToLocalStorage()
  }

  function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  return {
    items,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})