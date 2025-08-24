// src/components/home/CategoryGrid.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useCategories } from '../category/CategoryContext'
import Container from '../layout/Container'

const CategoryGrid = () => {
  const { categories, isLoading, error } = useCategories()

  if (isLoading) {
    return (
      <section className="py-16 bg-black">
        <Container>
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-700 border-t-white mx-auto"></div>
            <p className="mt-4 text-gray-300">Loading categories...</p>
          </div>
        </Container>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-16 bg-black">
        <Container>
          <div className="text-center text-red-400">
            <p>Failed to load categories. Please try again later.</p>
          </div>
        </Container>
      </section>
    )
  }

  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-black">
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-300 text-lg">
            Discover our curated collections
          </p>
        </div>
        
        {/* Responsive Grid - 2 columns on mobile (xs), 4 columns on larger screens */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/search?category=${category.slug}`}
              className="group relative block overflow-hidden rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Card Container */}
              <div className="relative h-48 sm:h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-900">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${category.gifUrl || category.imageUrl || '/assets/images/placeholder-category.jpg'})`
                  }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/60 transition-all duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end items-center text-center p-3 sm:p-4 lg:p-6">
                  {/* Icon - Only show on larger screens */}
                  {category.icon && (
                    <div className="hidden sm:block text-3xl md:text-4xl lg:text-5xl mb-2 lg:mb-4 transform transition-transform duration-300 group-hover:scale-110">
                      {category.icon}
                    </div>
                  )}
                  
                  {/* Title */}
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2 leading-tight">
                    {category.name}
                  </h3>
                  
                  {/* Description - Only show on larger screens */}
                  {category.description && (
                    <p className="hidden md:block text-white/80 text-sm lg:text-base mb-2 lg:mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {category.description}
                    </p>
                  )}
                  
                  {/* Call to Action - Simplified for mobile */}
                  <div className="px-3 py-2 sm:px-4 sm:py-2 lg:px-6 lg:py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 text-white font-medium text-xs sm:text-sm lg:text-base opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-white/30">
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <span className="hidden sm:inline">Shop Now</span>
                      <span className="sm:hidden">Shop</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default CategoryGrid
