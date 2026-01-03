import React from 'react'
import './ProductCard.css'

/**
 * ProductCard component to display a single product in card view
 * @param {Object} product - Product object
 * @param {Function} onEdit - Callback when edit button is clicked
 * @param {Function} onDelete - Callback when delete button is clicked
 */
function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-card-header">
        <h3 className="product-card-name">{product.name}</h3>
        <span className="product-card-category">{product.category}</span>
      </div>
      
      <div className="product-card-body">
        <div className="product-card-price">
          ${product.price.toFixed(2)}
        </div>
        
        {product.stock !== null && product.stock !== undefined && (
          <div className="product-card-stock">
            Stock: <span className={product.stock === 0 ? 'out-of-stock' : ''}>{product.stock}</span>
          </div>
        )}
        
        {product.description && (
          <div className="product-card-description">
            {product.description}
          </div>
        )}
      </div>
      
      <div className="product-card-actions">
        <button
          className="btn-edit"
          onClick={() => onEdit(product)}
          aria-label={`Edit ${product.name}`}
        >
          Edit
        </button>
        <button
          className="btn-delete"
          onClick={() => onDelete(product.id)}
          aria-label={`Delete ${product.name}`}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default ProductCard

