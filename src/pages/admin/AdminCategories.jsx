// src/pages/admin/AdminCategories.jsx
import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axiosInstance from '../../lib/axios'
import toast from 'react-hot-toast'
import { Edit, Trash2, Plus, Eye, EyeOff } from 'lucide-react'

const CategoryModal = ({ open, onClose, initial }) => {
  const [form, setForm] = useState({
    name: initial?.name || '',
    slug: initial?.slug || '',
    description: initial?.description || '',
    imageUrl: initial?.imageUrl || '',
    gifUrl: initial?.gifUrl || '',
    icon: initial?.icon || '',
    overlayColor: initial?.overlayColor || 'rgba(0, 0, 0, 0.3)',
    active: initial?.active ?? true,
    sortOrder: initial?.sortOrder || 0,
  })
  const qc = useQueryClient()

  const createCategory = useMutation({
    mutationFn: async (data) => {
      if (initial) {
        const res = await axiosInstance.put(`/categories/${initial.id}`, data)
        return res.data
      } else {
        const res = await axiosInstance.post('/categories', data)
        return res.data
      }
    },
    onSuccess: () => {
      toast.success(initial ? 'Category updated' : 'Category added')
      qc.invalidateQueries({ queryKey: ['categories'] })
      onClose()
    },
    onError: (e) => {
      toast.error(e.response?.data?.message || 'Failed to save category')
    }
  })

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }

  const handleNameChange = (name) => {
    setForm({
      ...form,
      name,
      slug: form.slug || generateSlug(name)
    })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    createCategory.mutate(form)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
          <h2 className="font-semibold text-lg">{initial ? 'Edit Category' : 'Add Category'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl font-bold">✕</button>
        </div>
        
        <form onSubmit={onSubmit} className="p-4 space-y-4">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                required
                value={form.name} 
                onChange={e => handleNameChange(e.target.value)} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                required
                value={form.slug} 
                onChange={e => setForm({...form, slug: e.target.value})} 
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              rows={3} 
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={form.description} 
              onChange={e => setForm({...form, description: e.target.value})} 
            />
          </div>

          {/* Media */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Static image URL"
                value={form.imageUrl} 
                onChange={e => setForm({...form, imageUrl: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GIF URL</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Animated GIF URL"
                value={form.gifUrl} 
                onChange={e => setForm({...form, gifUrl: e.target.value})} 
              />
            </div>
          </div>

          {/* Styling */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Icon (Emoji)</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="👑"
                value={form.icon} 
                onChange={e => setForm({...form, icon: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Overlay Color</label>
              <input 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="rgba(0, 0, 0, 0.3)"
                value={form.overlayColor} 
                onChange={e => setForm({...form, overlayColor: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
              <input 
                type="number"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.sortOrder} 
                onChange={e => setForm({...form, sortOrder: parseInt(e.target.value) || 0})} 
              />
            </div>
          </div>

          {/* Active */}
          <div className="flex items-center gap-2">
            <input 
              id="active" 
              type="checkbox" 
              checked={form.active}
              onChange={e => setForm({...form, active: e.target.checked})} 
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <label htmlFor="active" className="text-sm font-medium text-gray-700">
              Active (visible on homepage)
            </label>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <button 
              type="button" 
              onClick={onClose} 
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={createCategory.isLoading}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {createCategory.isLoading ? 'Saving...' : (initial ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const AdminCategories = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const qc = useQueryClient()

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await axiosInstance.get('/categories')
      return res.data.sort((a, b) => a.sortOrder - b.sortOrder)
    }
  })

  const deleteCategory = useMutation({
    mutationFn: async (id) => {
      await axiosInstance.delete(`/categories/${id}`)
    },
    onSuccess: () => {
      toast.success('Category deleted')
      qc.invalidateQueries({ queryKey: ['categories'] })
    },
    onError: (e) => {
      toast.error(e.response?.data?.message || 'Failed to delete category')
    }
  })

  const handleEdit = (category) => {
    setEditingCategory(category)
    setModalOpen(true)
  }

  const handleAdd = () => {
    setEditingCategory(null)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingCategory(null)
  }

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-1">Manage product categories and collections</p>
        </div>
        <button 
          onClick={handleAdd} 
          className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Loading */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Loading categories...</span>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto bg-white rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Preview</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Slug</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(categories || []).map(category => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {category.icon && <span className="text-2xl">{category.icon}</span>}
                        {category.gifUrl && (
                          <img src={category.gifUrl} alt={category.name} className="w-8 h-8 object-cover rounded" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{category.name}</div>
                      {category.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">{category.description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <code className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">{category.slug}</code>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                      {category.sortOrder}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                        category.active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {category.active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {category.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEdit(category)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteCategory.mutate(category.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-4">
            {(categories || []).map(category => (
              <div key={category.id} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {category.icon && <span className="text-2xl">{category.icon}</span>}
                    <div>
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      <code className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{category.slug}</code>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleEdit(category)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteCategory.mutate(category.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {category.description && (
                  <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                )}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Order: {category.sortOrder}</span>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                    category.active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {category.active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {category.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {(!categories || categories.length === 0) && !isLoading && (
            <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-gray-400 text-6xl mb-4">📁</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No categories yet</h3>
              <p className="text-gray-500 mb-6">Create your first product category to get started.</p>
              <button 
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add First Category
              </button>
            </div>
          )}
        </>
      )}

      <CategoryModal open={modalOpen} onClose={closeModal} initial={editingCategory} />
    </div>
  )
}

export default AdminCategories
