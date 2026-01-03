import React from 'react'
import './SearchBar.css'

/**
 * SearchBar component for searching products by name
 * @param {string} value - Current search value
 * @param {Function} onChange - Callback when search value changes
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search products by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="search-icon">🔍</span>
    </div>
  )
}

export default SearchBar

