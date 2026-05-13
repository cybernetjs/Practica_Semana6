import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Error de conexion'
    return Promise.reject(new Error(message))
  }
)

export const getProducts = async (limit = 20, skip = 0, search = '') => {
  const url = search
    ? `/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
    : `/products?limit=${limit}&skip=${skip}`
  const res = await apiClient.get(url)
  return res.data
}

export const getProductById = async (id) => {
  const res = await apiClient.get(`/products/${id}`)
  return res.data
}

export const createProduct = async (productData) => {
  const res = await apiClient.post('/products/add', productData)
  return res.data
}

export const getProductsByCategory = async (category, limit = 20, skip = 0) => {
  const res = await apiClient.get(`/products/category/${category}?limit=${limit}&skip=${skip}`)
  return res.data
}

export const getCategories = async () => {
  const res = await apiClient.get('/products/category-list')
  return res.data
}

export default apiClient
