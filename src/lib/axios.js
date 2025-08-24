import axios from 'axios'
import { env, getApiConfig } from '../config/env'
import { store } from '../store'
import { logout } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

const axiosInstance = axios.create(getApiConfig())

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Add debug logging in development
    if (env.DEBUG_MODE) {
      console.log('API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data
      })
    }
    
    return config
  },
  (error) => {
    if (env.DEBUG_MODE) {
      console.error('Request Error:', error)
    }
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    if (env.DEBUG_MODE) {
      console.log('API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data
      })
    }
    return response
  },
  async (error) => {
    if (env.DEBUG_MODE) {
      console.error('Response Error:', error.response || error)
    }
    
    if (error.response?.status === 401) {
      store.dispatch(logout())
      toast.error('Session expired. Please login again.')
    }
    
    return Promise.reject(error)
  }
)

export default axiosInstance
