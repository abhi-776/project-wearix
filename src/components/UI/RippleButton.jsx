import React, { useState, useEffect, useRef } from 'react'

const RippleButton = ({ 
  children, 
  onClick, 
  className = '', 
  disabled = false,
  variant = 'primary',
  size = 'default',
  ...props 
}) => {
  const [ripples, setRipples] = useState([])
  const buttonRef = useRef(null)

  const addRipple = (event) => {
    if (!buttonRef.current) return

    const button = buttonRef.current
    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
      size
    }

    setRipples(prev => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
    }, 600)
  }

  const handleClick = (event) => {
    if (!disabled) {
      addRipple(event)
      onClick && onClick(event)
    }
  }

  // Base styles
  const baseClasses = `
    relative overflow-hidden cursor-pointer transition-all duration-200 
    font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:cursor-not-allowed disabled:opacity-50
  `

  // Variant styles
  const variants = {
    primary: `
      bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg
      hover:from-purple-700 hover:to-blue-700 hover:shadow-xl
      focus:ring-purple-500 transform hover:scale-105
    `,
    secondary: `
      bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg
      hover:from-pink-600 hover:to-rose-600 hover:shadow-xl
      focus:ring-pink-500 transform hover:scale-105
    `,
    success: `
      bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg
      hover:from-green-600 hover:to-emerald-600 hover:shadow-xl
      focus:ring-green-500 transform hover:scale-105
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg
      hover:from-red-600 hover:to-pink-600 hover:shadow-xl
      focus:ring-red-500 transform hover:scale-105
    `,
    outline: `
      bg-transparent border-2 border-purple-600 text-purple-600 shadow-sm
      hover:bg-purple-50 hover:shadow-md focus:ring-purple-500
    `,
    ghost: `
      bg-white/10 backdrop-blur-sm border border-white/20 text-white shadow-lg
      hover:bg-white/20 hover:shadow-xl focus:ring-white/50 transform hover:scale-105
    `
  }

  // Size styles
  const sizes = {
    small: 'px-4 py-2 text-sm',
    default: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  }

  return (
    <button
      ref={buttonRef}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      {/* Button Content */}
      <span className="relative z-10">
        {children}
      </span>

      {/* Ripple Effects */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </button>
  )
}

export default RippleButton
