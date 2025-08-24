import { createSlice } from '@reduxjs/toolkit'

// Safe function to get and parse localStorage items
const getStoredItem = (key) => {
  try {
    const item = localStorage.getItem(key)
    return item && item !== 'undefined' ? JSON.parse(item) : null
  } catch (error) {
    console.error(`Error parsing localStorage item "${key}":`, error)
    return null
  }
}

const initialState = {
  user: getStoredItem('user'),
  token: localStorage.getItem('token') || null,
  refreshToken: localStorage.getItem('refreshToken') || null,
  isLoading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.isLoading = false
      state.user = action.payload.user
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
      
      // Safe localStorage storage
      try {
        localStorage.setItem('user', JSON.stringify(action.payload.user))
        localStorage.setItem('token', action.payload.token)
        localStorage.setItem('refreshToken', action.payload.refreshToken)
      } catch (error) {
        console.error('Error storing auth data:', error)
      }
    },
    loginFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null
      state.error = null
      
      // Safe localStorage cleanup
      try {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
      } catch (error) {
        console.error('Error clearing auth data:', error)
      }
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      
      try {
        localStorage.setItem('user', JSON.stringify(state.user))
      } catch (error) {
        console.error('Error updating user profile:', error)
      }
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, updateProfile } = authSlice.actions
export default authSlice.reducer
