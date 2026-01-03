import React from 'react'
import ProductTable from './ProductTable'
import ProductCard from './ProductCard'
import './ProductList.css'

/**
 * ProductList component to display products in either list or card view
 * @param {Array} products - Array of product objects
 * @param {string} view - Current view ('list' or 'card')
 * @param {Function} onEdit - Callback when edit button is clicked
 * @param {Function} onDelete - Callback when delete button is clicked
 */
function ProductList({ products, view, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-title">No products found</div>
        <div className="empty-state-text">Try adjusting your search or add a new product.</div>
      </div>
    )
  }

  if (view === 'list') {
    return <ProductTable products={products} onEdit={onEdit} onDelete={onDelete} />
  }

  return (
    <div className="product-card-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ProductList

