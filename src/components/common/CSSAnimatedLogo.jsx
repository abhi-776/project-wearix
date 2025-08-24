import React from 'react'
import { Link } from 'react-router-dom'

const CSSAnimatedLogo = () => {
  return (
    <Link to="/" className="flex items-center space-x-2">
      <span className="animated-wearix-logo text-6xl mt-5 font-harukaze text-white cursor-pointer">
        Wearix
      </span>
    </Link>
  )
}

export default CSSAnimatedLogo
