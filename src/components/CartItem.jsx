import { useDispatch } from 'react-redux'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import Swal from 'sweetalert2'
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../store/cartReducer.js'
import { formatCurrency } from '../utils/helpers.js'

function CartItem({ item }) {
  const dispatch = useDispatch()

  const handleRemove = async () => {
    const result = await Swal.fire({
      title: 'Remove item?',
      text: `Remove ${item.name} from your cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, remove it',
    })

    if (result.isConfirmed) {
      dispatch(removeFromCart(item))
      Swal.fire({
        title: 'Removed',
        text: 'Item removed from cart.',
        icon: 'success',
        confirmButtonColor: '#dc2626',
      })
    }
  }

  return (
    <article className="flex flex-col gap-4 rounded-[1.5rem] border border-red-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <img src={item.image} alt={item.name} className="h-24 w-full rounded-2xl object-cover sm:h-24 sm:w-24" />
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{item.restaurantName}</p>
          <p className="mt-2 text-sm font-semibold text-red-700">{formatCurrency(item.price)}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1">
            <button type="button" onClick={() => dispatch(decreaseQuantity(item))} className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:bg-white hover:text-red-600" aria-label={`Decrease ${item.name}`}>
              <FiMinus />
            </button>
            <span className="min-w-10 px-3 text-center text-sm font-bold text-slate-900">{item.quantity}</span>
            <button type="button" onClick={() => dispatch(increaseQuantity(item))} className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:bg-white hover:text-red-600" aria-label={`Increase ${item.name}`}>
              <FiPlus />
            </button>
          </div>
          <p className="text-sm font-semibold text-slate-700">{formatCurrency(item.price * item.quantity)}</p>
          <button type="button" onClick={handleRemove} className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100">
            <FiTrash2 />
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

export default CartItem
