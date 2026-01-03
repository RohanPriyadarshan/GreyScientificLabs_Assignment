import React, { useState, useMemo } from 'react'
import SearchBar from './components/SearchBar'
import ViewToggle from './components/ViewToggle'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'
import { useDebounce } from './hooks/useDebounce'
import './App.css'

/**
 * Main App component
 * Manages product state, search, pagination, and view preferences
 */
function App() {
  // Product state - stored in memory only
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Laptop',
      price: 999.99,
      category: 'Electronics',
      stock: 15,
      description: 'High-performance laptop for work and gaming'
    },
    {
      id: 2,
      name: 'Running Shoes',
      price: 79.99,
      category: 'Sports',
      stock: 30,
      description: 'Comfortable running shoes for daily workouts'
    },
    {
      id: 3,
      name: 'Coffee Maker',
      price: 49.99,
      category: 'Home & Garden',
      stock: 8,
      description: 'Automatic drip coffee maker'
    },
    {
      id: 4,
      name: 'JavaScript Book',
      price: 39.99,
      category: 'Books',
      stock: 20,
      description: 'Complete guide to modern JavaScript'
    },
    {
      id: 5,
      name: 'T-Shirt',
      price: 19.99,
      category: 'Clothing',
      stock: 0,
      description: 'Cotton t-shirt in various colors'
    },
    {
      id: 6,
      name: 'Headphones',
      price: 129.99,
      category: 'Electronics',
      stock: 12,
      description: 'Wireless noise-cancelling headphones'
    }
  ])

  // UI state
  const [searchQuery, setSearchQuery] = useState('')
  const [currentView, setCurrentView] = useState('list') // 'list' or 'card'
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  // Debounce search query with 500ms delay
  const debouncedSearchQuery = useDebounce(searchQuery, 500)

  // Filter products based on search query (by product name only)
  const filteredProducts = useMemo(() => {
    if (!debouncedSearchQuery.trim()) {
      return products
    }
    
    const query = debouncedSearchQuery.toLowerCase().trim()
    return products.filter(product =>
      product.name.toLowerCase().includes(query)
    )
  }, [products, debouncedSearchQuery])

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / pageSize)
  
  // Reset to page 1 when search changes or page size changes
  React.useEffect(() => {
    setCurrentPage(1)
  }, [debouncedSearchQuery, pageSize])

  // Get paginated products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    return filteredProducts.slice(startIndex, endIndex)
  }, [filteredProducts, currentPage, pageSize])

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  // Handle page size change
  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize)
    // Page will be reset to 1 by useEffect
  }

  // Handle add product
  const handleAddProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Math.max(...products.map(p => p.id), 0) + 1 // Generate new ID
    }
    setProducts(prev => [...prev, newProduct])
    setShowForm(false)
  }

  // Handle edit product
  const handleEditProduct = (productData) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === editingProduct.id
          ? { ...productData, id: editingProduct.id }
          : product
      )
    )
    setShowForm(false)
    setEditingProduct(null)
  }

  // Handle delete product
  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(product => product.id !== productId))
      
      // Adjust pagination if needed
      const newFiltered = filteredProducts.filter(p => p.id !== productId)
      const newTotalPages = Math.ceil(newFiltered.length / pageSize)
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages)
      }
    }
  }

  // Handle form submission (add or edit)
  const handleFormSubmit = (productData) => {
    if (editingProduct) {
      handleEditProduct(productData)
    } else {
      handleAddProduct(productData)
    }
  }

  // Open form for adding
  const handleAddClick = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  // Open form for editing
  const handleEditClick = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  // Close form
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Product Management</h1>
        <p className="app-subtitle">Manage your products with ease</p>
      </header>

      <div className="controls-section">
        <div className="controls-left">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <div className="controls-right">
          <ViewToggle currentView={currentView} onViewChange={setCurrentView} />
          <button className="btn btn-primary" onClick={handleAddClick}>
            + Add Product
          </button>
        </div>
      </div>

      <ProductList
        products={paginatedProducts}
        view={currentView}
        onEdit={handleEditClick}
        onDelete={handleDeleteProduct}
      />

      {filteredProducts.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          pageSize={pageSize}
          onPageSizeChange={handlePageSizeChange}
        />
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseForm}
        />
      )}
    </div>
  )
}

export default App

