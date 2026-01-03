import React from 'react'
import './ViewToggle.css'

/**
 * ViewToggle component to switch between List and Card views
 * @param {string} currentView - Current view ('list' or 'card')
 * @param {Function} onViewChange - Callback when view changes
 */
function ViewToggle({ currentView, onViewChange }) {
  return (
    <div className="view-toggle">
      <button
        className={`toggle-btn ${currentView === 'list' ? 'active' : ''}`}
        onClick={() => onViewChange('list')}
        aria-label="List View"
        title="List View"
      >
        ☰ List
      </button>
      <button
        className={`toggle-btn ${currentView === 'card' ? 'active' : ''}`}
        onClick={() => onViewChange('card')}
        aria-label="Card View"
        title="Card View"
      >
        ⊞ Card
      </button>
    </div>
  )
}

export default ViewToggle

