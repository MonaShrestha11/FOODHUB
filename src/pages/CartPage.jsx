import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem.jsx'
import EmptyState from '../components/EmptyState.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { calculateTotals } from '../utils/helpers.js'
import { useAuth } from '../context/AuthContext.jsx'

function CartPage() {
  const navigate = useNavigate()
  const items = useSelector((state) => state.cart.items)
  const totals = useMemo(() => calculateTotals(items), [items])
  const { user } = useAuth()

  if (!items.length) {
    return <EmptyState icon={null} title="Your cart is empty" description="Looks like you haven't added anything yet." actionLabel="Browse Restaurants" onAction={() => navigate('/restaurants')} />
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
      <section className="space-y-4">
        <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Cart</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950">Your Cart</h1>
          <p className="mt-2 text-sm leading-7 text-slate-600">Review your items and adjust quantities before checkout.</p>
        </div>
        <div className="space-y-4">
          {items.map((item) => <CartItem key={`${item.restaurantId}-${item.id}`} item={item} />)}
        </div>
      </section>

      <OrderSummary
        title="Summary"
        totals={totals}
        footer={
          <div className="flex flex-col gap-3">
            <button type="button" onClick={() => navigate('/restaurants')} className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Continue Shopping</button>
            <button type="button" onClick={() => navigate(user ? '/checkout' : '/login', user ? undefined : { state: { from: '/checkout' } })} className="rounded-full bg-[#A63D4F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">{user ? 'Proceed to Checkout' : 'Log in to Order'}</button>
          </div>
        }
      />
    </div>
  )
}

export default CartPage
