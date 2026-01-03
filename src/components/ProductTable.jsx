import React from 'react'
import './ProductTable.css'

/**
 * ProductTable component to display products in table/list view
 * @param {Array} products - Array of product objects
 * @param {Function} onEdit - Callback when edit button is clicked
 * @param {Function} onDelete - Callback when delete button is clicked
 */
function ProductTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return null
  }

  return (
    <div className="product-table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="product-name">{product.name}</td>
              <td>
                <span className="category-badge">{product.category}</span>
              </td>
              <td className="product-price">${product.price.toFixed(2)}</td>
              <td>
                {product.stock !== null && product.stock !== undefined ? (
                  <span className={product.stock === 0 ? 'stock-out' : 'stock-available'}>
                    {product.stock}
                  </span>
                ) : (
                  <span className="stock-na">—</span>
                )}
              </td>
              <td className="product-description">
                {product.description || <span className="text-muted">—</span>}
              </td>
              <td className="product-actions">
                <button
                  className="btn-edit-small"
                  onClick={() => onEdit(product)}
                  aria-label={`Edit ${product.name}`}
                >
                  Edit
                </button>
                <button
                  className="btn-delete-small"
                  onClick={() => onDelete(product.id)}
                  aria-label={`Delete ${product.name}`}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable

