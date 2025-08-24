
import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { ShoppingCart, Heart } from 'lucide-react'
import { addToCart } from '../../store/slices/cartSlice'
import { useCategories } from '../category/CategoryContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const { categories } = useCategories()

  // Find category details from context
  const categoryDetails = categories?.find(cat => 
    cat.id === product.categoryId || 
    cat.slug === product.category || 
    cat.name === product.category
  )

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation() // ✅ Prevent event bubbling
    dispatch(addToCart(product))
    toast.success('Added to cart!')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation() // ✅ Prevent event bubbling
    toast.success('Added to wishlist!')
  }

  const handleCategoryClick = (e) => {
    e.stopPropagation() // ✅ Prevent event bubbling to parent Link
  }

  return (
    <div className="group h-full">
      <Link to={`/product/${product.id}`} className="block h-full">
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col group-hover:-translate-y-1">
          
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <img
              src={product.imageUrl || '/src/assets/placeholder.png'}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Discount Badge */}
            {product.originalPrice && product.originalPrice > product.price && (
              <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </div>
            )}
            
            {/* Wishlist Button */}
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            >
              <Heart className="h-4 w-4 text-gray-600" />
            </button>
            
            {/* Quick Add to Cart - appears on hover */}
            <button
              onClick={handleAddToCart}
              className="absolute bottom-3 left-3 right-3 bg-black text-white py-2 px-4 rounded-xl font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-gray-800"
            >
              Quick Add
            </button>
          </div>
          
          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            {/* Category - Fixed nested link issue */}
            {categoryDetails && (
              <div 
                className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 font-medium uppercase tracking-wide mb-2 w-fit cursor-pointer"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  // Navigate programmatically instead of using nested Link
                  window.location.href = `/search?category=${categoryDetails.slug}`
                }}
              >
                {categoryDetails.icon && (
                  <span className="text-sm">{categoryDetails.icon}</span>
                )}
                {categoryDetails.name}
              </div>
            )}
            
            {/* Title */}
            <h3 className="text-gray-900 font-semibold text-sm leading-tight mb-2 flex-1 line-clamp-2">
              {product.name}
            </h3>
            
            {/* Price */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center space-x-2">
                <span className="text-black font-bold text-lg">
                  ₹{product.price?.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-gray-400 text-sm line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              
              {/* Desktop Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="hidden sm:flex p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
