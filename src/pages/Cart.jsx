import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingBag, Star, ArrowLeft } from 'lucide-react'
import { updateQuantity, removeFromCart } from '../store/slices/cartSlice'
import Container from '../components/layout/Container'
import RippleButton from '../components/UI/RippleButton'

const Cart = () => {
  const dispatch = useDispatch()
  const { items, total, itemCount } = useSelector((state) => state.cart)

  const handleQuantityUpdate = (id, newQuantity) => {
    if (newQuantity === 0) {
      dispatch(removeFromCart(id))
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }))
    }
  }

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-galaxy relative">
        {/* Galaxy Stars Background */}
        <div className="stars-pattern"></div>
        
        <Container>
          <div className="py-16 text-center relative z-10">
            <div className="max-w-md mx-auto">
              {/* Empty Cart Icon with Glow */}
              <div className="relative mb-8">
                <ShoppingBag className="h-24 w-24 text-gray-400 mx-auto drop-shadow-lg" />
                <div className="absolute inset-0 h-24 w-24 mx-auto bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl"></div>
              </div>
              
              <h1 className="text-4xl font-bold text-white mb-4">Your cart is empty</h1>
              <p className="text-gray-300 mb-8 text-lg">Start shopping to add items to your cart and build your perfect collection</p>
              
              <RippleButton
                variant="primary"
                size="large"
                className="bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 border border-gray-600"
              >
                <Link to="/" className="flex items-center space-x-3">
                  <ShoppingBag className="h-5 w-5" />
                  <span>Start Shopping</span>
                </Link>
              </RippleButton>
            </div>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-galaxy relative">
      {/* Galaxy Stars Background */}
      <div className="stars-pattern"></div>
      
      <Container>
        <div className="py-8 relative z-10">
          {/* Header with Back Button */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <RippleButton
                variant="ghost"
                size="small"
                className="bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10"
              >
                <Link to="/" className="flex items-center space-x-2">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </Link>
              </RippleButton>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">Shopping Cart</h1>
            </div>
            <div className="text-gray-300">
              <span className="text-sm">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-colors">
                  <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.imageUrl || '/src/assets/placeholder.png'}
                        alt={item.name}
                        className="h-24 w-24 sm:h-20 sm:w-20 object-cover rounded-xl border border-white/20"
                      />
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-lg font-semibold text-white mb-1">{item.name}</h3>
                      <p className="text-gray-400 text-sm mb-2">{item.category}</p>
                      
                      {/* Selected Options */}
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-3">
                        {item.selectedSize && (
                          <span className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-lg border border-gray-600/50">
                            Size: {item.selectedSize}
                          </span>
                        )}
                        {item.selectedColor && (
                          <span className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-lg border border-gray-600/50">
                            Color: {item.selectedColor}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-center sm:justify-start space-x-2">
                        <span className="text-2xl font-bold text-white">
                          ₹{item.price?.toLocaleString()}
                        </span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="text-lg text-gray-500 line-through">
                            ₹{item.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex flex-col items-center space-y-4">
                      <div className="flex items-center space-x-3 bg-white/10 rounded-xl p-2 border border-white/20">
                        <button
                          onClick={() => handleQuantityUpdate(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-semibold text-white">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityUpdate(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    {/* Item Total */}
                    <div className="text-center">
                      <p className="text-2xl font-bold text-white">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 sticky top-24">
                <div className="flex items-center space-x-2 mb-6">
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <h2 className="text-xl font-bold text-white">Order Summary</h2>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                    <span className="font-semibold">₹{total.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className={`font-semibold ${total >= 999 ? 'text-green-400' : ''}`}>
                      {total >= 999 ? 'FREE' : '₹99'}
                    </span>
                  </div>
                  
                  {total < 999 && (
                    <div className="text-xs text-gray-400 bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg">
                      Add ₹{(999 - total).toLocaleString()} more for free shipping!
                    </div>
                  )}
                  
                  <div className="border-t border-white/20 pt-4">
                    <div className="flex justify-between font-bold text-xl text-white">
                      <span>Total</span>
                      <span>₹{(total + (total >= 999 ? 0 : 99)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <RippleButton
                    variant="primary"
                    size="large"
                    className="w-full bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 border border-gray-600"
                  >
                    <Link to="/checkout" className="flex items-center justify-center space-x-3">
                      <ShoppingBag className="h-5 w-5" />
                      <span>Proceed to Checkout</span>
                    </Link>
                  </RippleButton>
                  
                  <RippleButton
                    variant="ghost"
                    className="w-full bg-white/5 border border-white/20 hover:bg-white/10"
                  >
                    <Link to="/" className="block text-center">
                      Continue Shopping
                    </Link>
                  </RippleButton>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="text-gray-400">
                      <div className="text-2xl mb-1">🔒</div>
                      <div className="text-xs">Secure</div>
                    </div>
                    <div className="text-gray-400">
                      <div className="text-2xl mb-1">🚚</div>
                      <div className="text-xs">Fast Ship</div>
                    </div>
                    <div className="text-gray-400">
                      <div className="text-2xl mb-1">↩️</div>
                      <div className="text-xs">Easy Return</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Cart
