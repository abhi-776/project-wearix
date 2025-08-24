import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Zap, Heart, AlignCenter } from 'lucide-react'
import Container from '../layout/Container'
import Carousel from '../common/Carousel'
import pkimg1 from '../../assets/images/pk/pk1.gif'
import pkimg2 from '../../assets/images/pk/pk2.gif'
import pkimg3 from '../../assets/images/goku/goku1.mp4'
import pkimg4 from '../../assets/images/goku/goku4.mp4' 
const HeroSection = () => {
  // Sample carousel images - replace with your actual GIFs/images
  const heroImages = [
    {
      url: pkimg1,
      alt: 'Customized Street Wear Collection 1',
      overlay: true,
      align: "center",
    },
    {
      url: pkimg2, 
      alt: 'Anime Inspired Fashion',
      overlay: true
    },
    {
      url: pkimg3,
      alt: 'Movie Character Merchandise',
      overlay: true
    },
    {
      url: pkimg4,
      alt: 'OG Street Style',
      overlay: true
    }
  ]

  return (
    <section className="bg-gradient-to-br from-[#6B1E23] via-[#2C0F12] to-[#1a0508] text-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12 lg:py-20">
          
          {/* Left Content */}
          <div className="space-y-8 z-10 relative">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">Premium Quality</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-infusive leading-none">
                <span className="block text-primary-100/30">CUSTOMISED</span>
                <span className="block text-primary-100/60 -mt-3">STREET</span>
                <span className="block text-white -mt-3">WEAR</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-primary-100/80 max-w-lg leading-relaxed">
                Express yourself with our unique collection of anime, movie, and OG-inspired streetwear
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>Fast Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-400" />
                <span>Custom Designs</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-blue-400" />
                <span>Premium Quality</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/search"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-[#6B1E23] rounded-xl font-bold text-lg hover:bg-primary-50 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/categories"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white border-2 border-white/30 rounded-xl font-semibold text-lg hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="relative">
            <div className="h-[500px] lg:h-[600px] relative">
              <Carousel 
                images={heroImages}
                autoPlay={true}
                interval={5000}
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce opacity-80" />
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse opacity-70" />
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#6B1E23]/20 to-transparent rounded-2xl pointer-events-none" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
