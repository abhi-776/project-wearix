import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Github, Heart, Mail, Phone, MapPin } from 'lucide-react'
import Container from './Container'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#6B1E23] via-[#2C0F12] to-[#1a0508] text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full animate-spin-slow"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-pink-600/20 to-yellow-600/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-full animate-pulse"></div>
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

      <Container>
        <div className="relative z-10">
          <div className="py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {/* Brand Section */}
              <div className="col-span-1 space-y-6">
                <div className="group">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-500/25 transition-all duration-300 transform group-hover:scale-110">
                      <span className="text-white font-bold text-xl font-harukaze">W</span>
                    </div>
                    <span className="text-3xl font-bold font-harukaze bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      Wearix
                    </span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    Express yourself with our unique collection of anime, movie, and OG-inspired streetwear. Quality meets creativity.
                  </p>
                </div>

                {/* Social Media */}
                <div>
                  <h4 className="font-semibold mb-4 text-primary-200">Follow Us</h4>
                  <div className="flex space-x-4">
                    {[
                      { icon: Facebook, href: '#', color: 'hover:bg-blue-600' },
                      { icon: Twitter, href: '#', color: 'hover:bg-sky-500' },
                      { icon: Instagram, href: '#', color: 'hover:bg-pink-600' },
                      { icon: Github, href: '#', color: 'hover:bg-gray-700' }
                    ].map((social, index) => {
                      const Icon = social.icon
                      return (
                        <Link
                          key={index}
                          to={social.href}
                          className={`w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                        >
                          <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-6">
                <h3 className="font-bold text-xl text-primary-200 border-b border-primary-500/30 pb-2">Quick Links</h3>
                <ul className="space-y-3">
                  {[
                    { to: '/', label: 'Home' },
                    { to: '/search', label: 'Shop All' },
                    { to: '/categories', label: 'Categories' },
                    { to: '/about', label: 'About Us' },
                    { to: '/contact', label: 'Contact' }
                  ].map((link, index) => (
                    <li key={index}>
                      <Link
                        to={link.to}
                        className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-flex items-center group"
                      >
                        <span className="w-0 h-px bg-primary-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customer Service */}
              <div className="space-y-6">
                <h3 className="font-bold text-xl text-primary-200 border-b border-primary-500/30 pb-2">Customer Care</h3>
                <ul className="space-y-3">
                  {[
                    { to: '/help', label: 'Help Center' },
                    { to: '/returns', label: 'Returns & Exchanges' },
                    { to: '/shipping', label: 'Shipping Info' },
                    { to: '/size-guide', label: 'Size Guide' },
                    { to: '/track-order', label: 'Track Your Order' }
                  ].map((link, index) => (
                    <li key={index}>
                      <Link
                        to={link.to}
                        className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-flex items-center group"
                      >
                        <span className="w-0 h-px bg-primary-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact & Legal */}
              <div className="space-y-6">
                <h3 className="font-bold text-xl text-primary-200 border-b border-primary-500/30 pb-2">Get in Touch</h3>
                
                {/* Contact Info */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Mail className="w-5 h-5 text-primary-400" />
                    <span className="text-sm">support@wearix.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Phone className="w-5 h-5 text-primary-400" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-start space-x-3 text-gray-300">
                    <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">123 Street Fashion Ave,<br />Style City, SC 12345</span>
                  </div>
                </div>

                {/* Legal Links */}
                <div>
                  <h4 className="font-semibold mb-3 text-primary-200">Legal</h4>
                  <ul className="space-y-2">
                    {[
                      { to: '/privacy', label: 'Privacy Policy' },
                      { to: '/terms', label: 'Terms of Service' },
                      { to: '/cookies', label: 'Cookie Policy' }
                    ].map((link, index) => (
                      <li key={index}>
                        <Link
                          to={link.to}
                          className="text-sm text-gray-400 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 backdrop-blur-sm py-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <p className="text-gray-300 text-sm flex items-center">
                © 2025 Wearix. Made with 
                <Heart className="w-4 h-4 text-red-500 mx-1 animate-pulse" />
                for style lovers.
              </p>
              
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>Accepted Payments:</span>
                <div className="flex space-x-2">
                  {['💳', '💰', '🏦', '📱'].map((emoji, index) => (
                    <span key={index} className="text-lg hover:scale-110 transition-transform cursor-default">
                      {emoji}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
