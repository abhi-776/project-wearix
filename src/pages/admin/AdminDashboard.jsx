import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  Package, 
  FolderOpen,
  ShoppingCart, 
  DollarSign, 
  BarChart3, 
  Settings,
  Home
} from 'lucide-react'

const AdminDashboard = () => {
  const adminLinks = [
    {
      to: '/admin/categories',
      icon: FolderOpen,
      title: 'Categories',
      description: 'Manage product categories',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      to: '/admin/products',
      icon: Package,
      title: 'Products',
      description: 'Manage inventory',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      to: '/admin/users',
      icon: Users,
      title: 'Users',
      description: 'Manage customers',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      to: '/admin/orders',
      icon: ShoppingCart,
      title: 'Orders',
      description: 'View and manage orders',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage your e-commerce platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminLinks.map((link) => {
          const IconComponent = link.icon
          return (
            <Link 
              key={link.to}
              to={link.to} 
              className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              <div className={`w-12 h-12 ${link.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <IconComponent className={`w-6 h-6 ${link.color}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-700">
                {link.title}
              </h3>
              <p className="text-sm text-gray-600">
                {link.description}
              </p>
            </Link>
          )
        })}
      </div>

      {/* Quick Stats Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">124</p>
            </div>
            <Package className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
            <FolderOpen className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">1,234</p>
            </div>
            <Users className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">567</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-orange-600" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
