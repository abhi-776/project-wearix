// src/components/product/ProductGrid.jsx
import React, { useState, useEffect } from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import ProductCard from './ProductCard'
import { useCategories } from '../category/CategoryContext'

const ProductGrid = ({ products, loading, error }) => {
  const [isMobile, setIsMobile] = useState(false)
  const { categories } = useCategories()
  
  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
      slidesToSlide: 1
    },
    tablet: {
      breakpoint: { max: 1023, min: 640 },
      items: 3,
      slidesToSlide: 1
    },
    mobile: {
      breakpoint: { max: 639, min: 0 },
      items: 1.2, // Shows part of next card
      slidesToSlide: 1
    }
  }

  // Helper function to get category details
  const getCategoryDetails = (product) => {
    if (!categories) return null
    return categories.find(cat => 
      cat.id === product.categoryId || 
      cat.slug === product.category || 
      cat.name === product.category
    )
  }

  if (loading) {
    return (
      <div className="bg-black min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-700 border-t-white mx-auto"></div>
            <p className="mt-4 text-white">Loading products...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-black min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-red-400">
            <p>Error: {error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="bg-black min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <p className="text-xl">No products found</p>
          </div>
        </div>
      </div>
    )
  }

  // Group products by category for mobile carousel using category details from context
  const groupedProducts = products.reduce((acc, product) => {
    const categoryDetails = getCategoryDetails(product)
    const categoryName = categoryDetails?.name || product.category || 'Other'
    const categoryData = {
      name: categoryName,
      icon: categoryDetails?.icon || null,
      slug: categoryDetails?.slug || null
    }
    
    if (!acc[categoryName]) {
      acc[categoryName] = {
        products: [],
        categoryData
      }
    }
    acc[categoryName].products.push(product)
    return acc
  }, {})

  return (
    <section className="bg-black min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        
        {/* Desktop/Tablet Grid View */}
        <div className="hidden sm:block">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Mobile Carousel View - Category-wise */}
        <div className="sm:hidden space-y-8">
          {Object.entries(groupedProducts).map(([categoryName, { products: categoryProducts, categoryData }]) => (
            <div key={categoryName} className="space-y-4">
              {/* Category Title */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {categoryData.icon && (
                    <span className="text-xl">{categoryData.icon}</span>
                  )}
                  <h3 className="text-white text-xl font-bold">{categoryName}</h3>
                </div>
                <span className="text-gray-400 text-sm">{categoryProducts.length} items</span>
              </div>
              
              {/* Category Carousel */}
              <Carousel
                responsive={responsive}
                swipeable={true}
                draggable={true}
                showDots={false}
                ssr={true}
                infinite={categoryProducts.length > 1}
                autoPlay={false}
                keyBoardControl={true}
                customTransition="transform 300ms ease-in-out"
                transitionDuration={300}
                containerClass="carousel-container-mobile"
                removeArrowOnDeviceType={["mobile"]}
                itemClass="carousel-item-mobile"
                partialVisible={true}
              >
                {categoryProducts.map((product) => (
                  <div key={product.id} className="px-2">
                    <ProductCard product={product} />
                  </div>
                ))}
              </Carousel>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductGrid
