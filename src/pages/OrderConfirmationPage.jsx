import { useMemo } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import { calculateTotals, formatCurrency } from '../utils/helpers.js'
import { getLastOrder } from '../utils/orderStorage.js'

function OrderConfirmationPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const order = useMemo(() => location.state || getLastOrder(), [location.state])

  if (!order) {
    return <EmptyState icon="🎉" title="Order Confirmed!" description="Your latest order details are unavailable. You can continue browsing FoodHub." actionLabel="Continue Shopping" onAction={() => navigate('/')} />
  }

  const totals = order.totals || calculateTotals(order.items || [])

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[2.5rem] border border-emerald-100 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-5xl">🎉</div>
        <h1 className="mt-6 text-4xl font-black text-slate-950">Order Confirmed!</h1>
        <p className="mt-3 text-base leading-8 text-slate-600">Thank you for ordering with FoodHub.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[{ label: 'Order Number', value: order.orderNumber }, { label: 'Estimated Delivery', value: order.estimatedDelivery }, { label: 'Payment Method', value: order.paymentMethod }, { label: 'Payment Status', value: order.paymentStatus }].map((entry) => (
            <div key={entry.label} className="rounded-[1.4rem] bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{entry.label}</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{entry.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-black text-slate-950">Delivery Address</h2>
          <p className="mt-3 max-w-2xl rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700">{order.deliveryAddress}</p>
        </div>

        <button type="button" onClick={() => navigate('/')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A63D4F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">
          Continue Shopping
          <FiArrowRight />
        </button>
      </section>

      <OrderSummary
        title="Order Details"
        items={order.items || []}
        totals={totals}
        footer={<div className="rounded-[1.4rem] bg-emerald-50 p-5 text-sm text-emerald-700"><p className="font-semibold">Payment status</p><p className="mt-1 text-slate-700">{order.paymentStatus}</p><p className="mt-4 font-semibold text-slate-900">Subtotal: {formatCurrency(totals.subtotal)}</p></div>}
      />
    </div>
  )
}

export default OrderConfirmationPage
