const ORDER_STORAGE_KEY = 'foodhub-last-order'

export const saveLastOrder = (order) => {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order))
}

export const getLastOrder = () => {
  const raw = localStorage.getItem(ORDER_STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const clearLastOrder = () => {
  localStorage.removeItem(ORDER_STORAGE_KEY)
}
