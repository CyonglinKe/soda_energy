import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const productService = {
  async getAllProducts() {
    const response = await axios.get(`${API_BASE_URL}/Products`)
    return response.data
  },

  async getProductById(id) {
    const response = await axios.get(`${API_BASE_URL}/Products/${id}`)
    return response.data
  },

  async createProduct(productData, token) {
    const response = await axios.post(
      `${API_BASE_URL}/Products`,
      productData,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    return response.data
  }
}