import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { Star, ShoppingCart, Heart, Share2, Plus, Minus, Shield, Truck, RotateCcw, ArrowLeft, ZoomIn } from 'lucide-react'
import { addToCart } from '../store/slices/cartSlice'
import Container from '../components/layout/Container'
import ProductGrid from '../components/product/ProductGrid'
import RippleButton from '../components/UI/RippleButton'
import axiosInstance from '../lib/axios'
import toast from 'react-hot-toast'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false)

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const response = await axiosInstance.get(`/products/${id}`)
      return response.data
    }
  })

  const { data: relatedProducts } = useQuery({
    queryKey: ['related-products', product?.category],
    queryFn: async () => {
      if (!product?.category) return []
      const response = await axiosInstance.get(`/products?category=${product.category}&limit=4`)
      return response.data?.filter(p => p.id !== parseInt(id)) || []
    },
    enabled: !!product?.category
  })

  const handleAddToCart = () => {
    if (!selectedSize && product?.sizes?.length > 0) {
      toast.error('Please select a size')
      return
    }
    
    dispatch(addToCart({
      ...product,
      quantity,
      selectedSize,
      selectedColor
    }))
    toast.success('Added to cart!')
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 99)) {
      setQuantity(newQuantity)
    }
  }

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted)
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-white mx-auto mb-4"></div>
          <p className="text-white animate-pulse text-lg">Loading amazing product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">😢</div>
          <h1 className="text-3xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-gray-300 mb-6">The product you're looking for doesn't exist or may have been removed.</p>
          <RippleButton
            onClick={() => navigate('/search')}
            variant="primary"
            className="bg-gradient-to-r from-gray-800 to-gray-600 hover:from-gray-700 hover:to-gray-500"
          >
            Browse Products
          </RippleButton>
        </div>
      </div>
    )
  }

  const productImages = product.images?.length > 0 ? product.images : [product.imageUrl]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Shiny animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-gray-800/30 via-gray-600/20 to-gray-800/30 rounded-full animate-spin opacity-30" style={{ animationDuration: '20s' }}></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-gray-700/20 via-gray-500/10 to-gray-700/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-white/5 to-gray-300/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-gray-600/10 to-gray-400/10 rounded-full animate-bounce" style={{ animationDuration: '4s' }}></div>
        
        {/* Shiny overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-transparent"></div>
      </div>

      {/* Main content with proper responsive constraints */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back Navigation */}
        <div className="py-4 sm:py-6">
          <RippleButton
            onClick={() => navigate(-1)}
            variant="ghost"
            size="small"
            className="mb-4 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10"
          >
            <div className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </div>
          </RippleButton>
          
          <nav className="text-sm text-gray-400 break-words">
            <span>Home</span> / <span>Products</span> / <span className="text-white truncate">{product.name}</span>
          </nav>
        </div>

        <div className="pb-8 sm:pb-16">
          {/* Product Details - Responsive Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-12 lg:mb-20">
            {/* Product Images */}
            <div className="w-full space-y-4">
              {/* Main Image */}
              <div className="relative group w-full">
                <div className="aspect-square w-full overflow-hidden rounded-2xl lg:rounded-3xl bg-white/5 backdrop-blur-sm shadow-2xl border border-white/10">
                  <img
                    src={productImages[selectedImageIndex] || '/src/assets/placeholder.png'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <button
                    onClick={() => setShowImageModal(true)}
                    className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                  >
                    <ZoomIn className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </button>
                </div>
              </div>

              {/* Thumbnail Images */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square rounded-lg lg:rounded-2xl overflow-hidden border-2 transition-all backdrop-blur-sm ${
                        selectedImageIndex === index
                          ? 'border-gray-400 shadow-lg shadow-gray-500/25 scale-105'
                          : 'border-white/20 hover:border-white/40 bg-white/5'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="w-full space-y-6 lg:space-y-8">
              {/* Header */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-6 lg:p-8 border border-white/10">
                <div className="flex items-start justify-between mb-4">
                  <div className="min-w-0 flex-1 pr-4">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-2 break-words">
                      {product.name}
                    </h1>
                    <p className="text-gray-300 font-medium text-base lg:text-lg">{product.category}</p>
                  </div>
                  <button
                    onClick={handleWishlistToggle}
                    className={`flex-shrink-0 p-3 lg:p-4 rounded-xl lg:rounded-2xl transition-all ${
                      isWishlisted
                        ? 'bg-red-500/20 text-red-300 border-2 border-red-400'
                        : 'bg-white/10 text-gray-300 hover:bg-red-50/10 hover:text-red-300 border-2 border-white/20'
                    }`}
                  >
                    <Heart className={`w-5 h-5 lg:w-6 lg:h-6 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${
                          i < Math.floor(product.rating || 4.5)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-500'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-300 text-sm sm:text-base">({product.reviewCount || 0} reviews)</span>
                </div>

                {/* Pricing */}
                <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-4 lg:p-6 rounded-xl lg:rounded-2xl border border-gray-600/30">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                    <span className="text-3xl sm:text-4xl font-bold text-white">
                      ₹{product.price?.toLocaleString()}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <>
                        <span className="text-xl sm:text-2xl text-gray-400 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                        <span className="px-2 sm:px-3 py-1 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs sm:text-sm font-bold rounded-full">
                          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-green-400 font-medium mt-2 text-sm sm:text-base">✓ Best Price Guaranteed</p>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl lg:rounded-2xl p-4 lg:p-6 border border-white/10">
                <h3 className="text-lg lg:text-xl font-semibold mb-3 text-white">Description</h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base break-words">{product.description}</p>
              </div>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="bg-white/5 backdrop-blur-sm rounded-xl lg:rounded-2xl p-4 lg:p-6 border border-white/10">
                  <label className="block text-lg font-semibold text-white mb-4">
                    Size
                  </label>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 sm:px-6 sm:py-3 border-2 rounded-lg lg:rounded-xl font-medium transition-all text-sm sm:text-base ${
                          selectedSize === size
                            ? 'border-gray-400 bg-gray-600/30 text-white scale-105 shadow-lg shadow-gray-500/25'
                            : 'border-white/30 hover:border-gray-400 hover:bg-gray-600/20 text-gray-300 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="bg-white/5 backdrop-blur-sm rounded-xl lg:rounded-2xl p-4 lg:p-6 border border-white/10">
                  <label className="block text-lg font-semibold text-white mb-4">
                    Color
                  </label>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 sm:px-6 sm:py-3 border-2 rounded-lg lg:rounded-xl font-medium transition-all text-sm sm:text-base ${
                          selectedColor === color
                            ? 'border-gray-400 bg-gray-600/30 text-white scale-105 shadow-lg shadow-gray-500/25'
                            : 'border-white/30 hover:border-gray-400 hover:bg-gray-600/20 text-gray-300 hover:text-white'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl lg:rounded-2xl p-4 lg:p-6 border border-white/10">
                <label className="block text-lg font-semibold text-white mb-4">
                  Quantity
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center border-2 border-white/30 rounded-xl overflow-hidden bg-white/5 w-fit">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      className="p-3 hover:bg-white/10 transition-colors disabled:opacity-50 text-white"
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                    <span className="px-4 sm:px-6 py-3 font-bold text-lg bg-white/10 text-white min-w-[4rem] text-center">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      className="p-3 hover:bg-white/10 transition-colors disabled:opacity-50 text-white"
                      disabled={quantity >= (product?.stock || 99)}
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  </div>
                  <span className={`text-sm font-medium ${
                    product.stock > 10 ? 'text-green-400' : product.stock > 0 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {product.stock > 0 
                      ? `${product.stock} in stock` 
                      : 'Out of stock'
                    }
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <RippleButton
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  variant="primary"
                  size="large"
                  className="w-full bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 border border-gray-600"
                >
                  <div className="flex items-center justify-center space-x-3">
                    <ShoppingCart className="h-5 w-5 lg:h-6 lg:w-6" />
                    <span className="text-sm sm:text-base lg:text-lg">{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                  </div>
                </RippleButton>
                
                <RippleButton
                  onClick={handleShare}
                  variant="ghost"
                  className="w-full bg-white/5 border border-white/20 hover:bg-white/10"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Share2 className="h-4 w-4 lg:h-5 lg:w-5" />
                    <span className="text-sm sm:text-base">Share</span>
                  </div>
                </RippleButton>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4 pt-6">
                {[
                  { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999' },
                  { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
                  { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' }
                ].map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div key={index} className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 p-3 lg:p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                      <Icon className="w-6 h-6 lg:w-8 lg:h-8 text-gray-300 flex-shrink-0" />
                      <div className="text-center sm:text-left">
                        <p className="font-semibold text-white text-sm lg:text-base">{feature.title}</p>
                        <p className="text-xs lg:text-sm text-gray-400">{feature.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts && relatedProducts.length > 0 && (
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/10">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 lg:mb-8 text-center">You Might Also Like</h2>
              <div className="w-full overflow-hidden">
                <ProductGrid products={relatedProducts} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" onClick={() => setShowImageModal(false)}>
          <div className="max-w-4xl max-h-full w-full">
            <img
              src={productImages[selectedImageIndex]}
              alt={product.name}
              className="max-w-full max-h-full object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetails
