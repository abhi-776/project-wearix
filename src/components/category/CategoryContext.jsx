// src/contexts/CategoryContext.jsx
import React, { createContext, useContext } from 'react'
import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../../lib/axios'

const CategoryContext = createContext()

export const CategoryProvider = ({ children }) => {
  const { data: categories, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await axiosInstance.get('/categories')
      return response.data.filter(cat => cat.active).sort((a, b) => a.sortOrder - b.sortOrder)
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  })

  return (
    <CategoryContext.Provider value={{ categories, isLoading, error }}>
      {children}
    </CategoryContext.Provider>
  )
}

export const useCategories = () => {
  const context = useContext(CategoryContext)
  if (!context) {
    throw new Error('useCategories must be used within CategoryProvider')
  }
  return context
}
