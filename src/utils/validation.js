/**
 * Validation helper functions for product form
 */

/**
 * Validates product name
 * @param {string} name - Product name
 * @returns {string|null} Error message or null if valid
 */
export const validateName = (name) => {
  if (!name || name.trim() === '') {
    return 'Product name is required'
  }
  return null
}

/**
 * Validates product price
 * @param {string|number} price - Product price
 * @returns {string|null} Error message or null if valid
 */
export const validatePrice = (price) => {
  if (!price || price === '') {
    return 'Price is required'
  }
  const numPrice = Number(price)
  if (isNaN(numPrice) || numPrice <= 0) {
    return 'Price must be a valid positive number'
  }
  return null
}

/**
 * Validates product category
 * @param {string} category - Product category
 * @returns {string|null} Error message or null if valid
 */
export const validateCategory = (category) => {
  if (!category || category.trim() === '') {
    return 'Category is required'
  }
  return null
}

/**
 * Validates product stock (optional field)
 * @param {string|number} stock - Product stock
 * @returns {string|null} Error message or null if valid
 */
export const validateStock = (stock) => {
  if (stock === '' || stock === null || stock === undefined) {
    return null // Stock is optional
  }
  const numStock = Number(stock)
  if (isNaN(numStock) || numStock < 0) {
    return 'Stock must be a valid non-negative number'
  }
  return null
}

/**
 * Validates entire product form data
 * @param {Object} productData - Product data object
 * @returns {Object} Object with validation errors
 */
export const validateProduct = (productData) => {
  const errors = {}
  
  const nameError = validateName(productData.name)
  if (nameError) errors.name = nameError
  
  const priceError = validatePrice(productData.price)
  if (priceError) errors.price = priceError
  
  const categoryError = validateCategory(productData.category)
  if (categoryError) errors.category = categoryError
  
  const stockError = validateStock(productData.stock)
  if (stockError) errors.stock = stockError
  
  return errors
}

