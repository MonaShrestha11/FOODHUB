import { useMemo, useState } from 'react'
import { FiCreditCard, FiDollarSign } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'
import PaymentMethod from '../components/PaymentMethod.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import EmptyState from '../components/EmptyState.jsx'
import EsewaPayment from '../components/payment/EsewaPayment.jsx'
import KhaltiPayment from '../components/payment/KhaltiPayment.jsx'
import { clearCart } from '../store/cartReducer.js'
import { calculateTotals, generateOrderNumber, isValidNepaliPhone } from '../utils/helpers.js'
import { saveLastOrder } from '../utils/orderStorage.js'
import { useAuth } from '../context/AuthContext.jsx'

function CheckoutPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const totals = useMemo(() => calculateTotals(items), [items])
  const { user } = useAuth()

  const [form, setForm] = useState({ fullName: '', phoneNumber: '', deliveryAddress: '', additionalNotes: '' })
  const [errors, setErrors] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('cash-on-delivery')
  const [processing, setProcessing] = useState(false)

  if (!user) {
    return <Navigate to="/login" replace state={{ from: '/checkout' }} />
  }

  if (!items.length) {
    return <EmptyState icon="🛒" title="Your cart is empty" description="Add a few items before moving to checkout." actionLabel="Browse Restaurants" onAction={() => navigate('/restaurants')} />
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.'
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = 'Phone number is required.'
    else if (!isValidNepaliPhone(form.phoneNumber)) nextErrors.phoneNumber = 'Enter a valid Nepali phone number.'
    if (!form.deliveryAddress.trim()) nextErrors.deliveryAddress = 'Delivery address is required.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const completeOrder = async (paymentLabel, paymentStatus) => {
    const order = {
      orderNumber: generateOrderNumber(),
      orderDate: new Date().toISOString(),
      estimatedDelivery: '30–40 minutes',
      paymentMethod: paymentLabel,
      paymentStatus,
      deliveryAddress: form.deliveryAddress,
      customerName: form.fullName,
      phoneNumber: form.phoneNumber,
      additionalNotes: form.additionalNotes,
      items,
      totals,
    }

    saveLastOrder(order)
    dispatch(clearCart())
    await Swal.fire({ title: 'Order Confirmed!', text: 'Thank you for ordering with FoodHub.', icon: 'success', confirmButtonColor: '#dc2626' })
    navigate('/order-confirmation', { state: order })
  }

  const handleOrder = async () => {
    if (!validateForm()) {
      toast.error('Please fix the highlighted fields.')
      return
    }

    if (!paymentMethod) {
      toast.error('Please select a payment method.')
      return
    }

    if (paymentMethod === 'cash-on-delivery') {
      await completeOrder('Cash on Delivery', 'Cash on Delivery')
      return
    }

    const paymentLabel = paymentMethod === 'esewa' ? 'eSewa' : 'Khalti'
    setProcessing(true)
    toast.info(`Processing ${paymentLabel} payment...`)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setProcessing(false)
    await completeOrder(paymentLabel, 'Paid')
  }

  const paymentCards = [
    { id: 'cash-on-delivery', title: 'Cash on Delivery', description: 'Pay in cash when your food arrives.', badge: 'Popular', icon: <FiDollarSign className="text-red-600" /> },
    { id: 'esewa', title: 'eSewa', description: 'Pay securely using eSewa.', badge: 'Digital', icon: <span className="text-lg font-black text-green-600">e</span> },
    { id: 'khalti', title: 'Khalti', description: 'Pay securely using Khalti.', badge: 'Digital', icon: <FiCreditCard className="text-purple-600" /> },
  ]

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-6">
        <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Checkout</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950">Checkout</h1>
          <p className="mt-2 text-sm leading-7 text-slate-600">Fill in your delivery information and choose how you want to pay.</p>
        </div>

        <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-black text-slate-950">Delivery Information</h2>
          <div className="mt-5 grid gap-5">
            {[{ name: 'fullName', label: 'Full Name', placeholder: 'Your full name' }, { name: 'phoneNumber', label: 'Phone Number', placeholder: '+977 98XXXXXXXX' }].map((field) => (
              <label key={field.name} className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">{field.label}</span>
                <input
                  value={form[field.name]}
                  onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                  placeholder={field.placeholder}
                  className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-4 ${errors[field.name] ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-slate-200 focus:border-red-300 focus:ring-red-100'}`}
                />
                {errors[field.name] ? <p className="text-sm text-red-600">{errors[field.name]}</p> : null}
              </label>
            ))}

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Delivery Address</span>
              <textarea
                value={form.deliveryAddress}
                onChange={(event) => setForm((current) => ({ ...current, deliveryAddress: event.target.value }))}
                placeholder="New Baneshwor, Kathmandu"
                rows={4}
                className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-4 ${errors.deliveryAddress ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-slate-200 focus:border-red-300 focus:ring-red-100'}`}
              />
              {errors.deliveryAddress ? <p className="text-sm text-red-600">{errors.deliveryAddress}</p> : null}
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Additional Notes</span>
              <textarea
                value={form.additionalNotes}
                onChange={(event) => setForm((current) => ({ ...current, additionalNotes: event.target.value }))}
                placeholder="Leave at the gate, call on arrival..."
                rows={3}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-red-300 focus:ring-4 focus:ring-red-100"
              />
            </label>
          </div>
        </div>

        <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-black text-slate-950">Choose Payment Method</h2>
          <div className="mt-5 grid gap-4">
            {paymentCards.map((card) => (
              <PaymentMethod key={card.id} {...card} selected={paymentMethod === card.id} onSelect={setPaymentMethod} />
            ))}
          </div>
          <div className="mt-5 grid gap-4">
            {paymentMethod === 'esewa' ? <EsewaPayment amount={totals.grandTotal} loading={processing} onProceed={handleOrder} /> : null}
            {paymentMethod === 'khalti' ? <KhaltiPayment amount={totals.grandTotal} loading={processing} onProceed={handleOrder} /> : null}
          </div>
        </div>
      </section>

      <OrderSummary
        title="Order Summary"
        items={items}
        totals={totals}
        footer={<button type="button" onClick={handleOrder} disabled={processing} className="w-full rounded-full bg-[#A63D4F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#701622] disabled:cursor-not-allowed disabled:opacity-70">{processing ? 'Processing...' : 'Place Order'}</button>}
      />
    </div>
  )
}

export default CheckoutPage
