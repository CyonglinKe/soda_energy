import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const useProductStore = defineStore('product', () => {
  // 狀態
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 計算屬性
  const featuredProducts = computed(() => {
    return products.value.filter(p => p.isFeatured || products.value.slice(0, 3))
  })

  // Actions
  async function fetchAllProducts() {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE_URL}/Products`)
      products.value = response.data
      return products.value
    } catch (err) {
      error.value = err.message
      console.error('Failed to fetch products:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchProductById(id) {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE_URL}/Products/${id}`)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Failed to fetch product:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  async function fetchFeaturedProducts() {
    loading.value = true
    try {
      await fetchAllProducts()
      return featuredProducts.value
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    error,
    featuredProducts,
    fetchAllProducts,
    fetchProductById,
    fetchFeaturedProducts
  }
})



