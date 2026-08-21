export const ADD_TO_CART = 'ADD_TO_CART'
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART'
export const INCREASE_QUANTITY = 'INCREASE_QUANTITY'
export const DECREASE_QUANTITY = 'DECREASE_QUANTITY'
export const CLEAR_CART = 'CLEAR_CART'

export const addToCart = (payload) => ({ type: ADD_TO_CART, payload })
export const removeFromCart = (payload) => ({ type: REMOVE_FROM_CART, payload })
export const increaseQuantity = (payload) => ({ type: INCREASE_QUANTITY, payload })
export const decreaseQuantity = (payload) => ({ type: DECREASE_QUANTITY, payload })
export const clearCart = () => ({ type: CLEAR_CART })

const initialState = { items: [] }

const getItemIndex = (items, payload) =>
  items.findIndex((item) => item.id === payload.id && item.restaurantId === payload.restaurantId)

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const itemIndex = getItemIndex(state.items, action.payload)
      if (itemIndex >= 0) {
        const nextItems = [...state.items]
        nextItems[itemIndex] = {
          ...nextItems[itemIndex],
          quantity: nextItems[itemIndex].quantity + (action.payload.quantity || 1),
        }
        return { ...state, items: nextItems }
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }],
      }
    }
    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => !(item.id === action.payload.id && item.restaurantId === action.payload.restaurantId)),
      }
    case INCREASE_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id && item.restaurantId === action.payload.restaurantId ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      }
    case DECREASE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id && item.restaurantId === action.payload.restaurantId ? { ...item, quantity: item.quantity - 1 } : item,
          )
          .filter((item) => item.quantity > 0),
      }
    case CLEAR_CART:
      return initialState
    default:
      return state
  }
}
