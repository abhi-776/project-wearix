import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/layout/Container'
import ProductGrid from '../components/product/ProductGrid'
import axiosInstance from '../lib/axios'
import CategoryGrid from '../components/category/CategoryGrid'
import HeroSection from '../components/sections/HeroSection'

const Home = () => {
  const { data: featuredProducts, isLoading, error } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const response = await axiosInstance.get('/products?featured=true&limit=8')
      return response.data
    }
  })

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Featured Products */}
      <section className="py-16 bg-black">
        <Container>
          <div className="text-center mb-12 mt-10">
            <h1 className="text-4xl font-harukaze text-red-900 ">
              "They call him OG"
            </h1>
            <h2 className='text-gray-200'>MERCH LIVE</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Check out now.
            </p>
          </div>
          
          <ProductGrid 
            products={featuredProducts} 
            loading={isLoading} 
            error={error?.message} 
          />
          
          {/* Reduced margin from mt-1 to mt-6 or mt-4 for less space */}
          <div className="text-center mt-6">
            <Link
              to="/search"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </Container>
      </section>

      <CategoryGrid />
    </div>
  )
}

export default Home
