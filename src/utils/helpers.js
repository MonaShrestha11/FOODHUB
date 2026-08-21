export const formatCurrency = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString('en-IN')}`

export const createCartItemKey = (item) => `${item.restaurantId}-${item.id}`

export const calculateTotals = (items) => {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
  const deliveryFee = subtotal > 0 ? 100 : 0
  const tax = Math.round(subtotal * 0.15)
  const grandTotal = subtotal + deliveryFee + tax

  return { subtotal, deliveryFee, tax, grandTotal }
}

export const isValidNepaliPhone = (phone) => {
  const cleaned = phone.replace(/\s+/g, '')
  return /^(?:\+?977[- ]?)?(?:98|97)\d{8}$/.test(cleaned)
}

export const generateOrderNumber = () => {
  const now = new Date()
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  const randomPart = String(Math.floor(1000 + Math.random() * 9000))
  return `FH-${datePart}-${randomPart}`
}

export const groupMenuItems = (items) =>
  items.reduce((groups, item) => {
    if (!groups[item.category]) {
      groups[item.category] = []
    }
    groups[item.category].push(item)
    return groups
  }, {})
