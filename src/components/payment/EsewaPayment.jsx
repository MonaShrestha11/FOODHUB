import { FiShield } from 'react-icons/fi'

function EsewaPayment({ amount, loading, onProceed }) {
  return (
    <div className="rounded-[1.5rem] border border-red-100 bg-red-50 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">eSewa Payment</p>
          <h4 className="mt-1 text-lg font-bold text-slate-900"> eSewa checkout</h4>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">Secure demo</span>
      </div>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2 font-medium text-slate-700"><FiShield className="text-red-600" /> FoodHub order amount: <span className="font-bold text-slate-900">Rs. {amount.toLocaleString('en-IN')}</span></p>
        <p>Payment method: eSewa</p>
        <p>Amount: Rs. {amount.toLocaleString('en-IN')}</p>
      </div>
      <button type="button" onClick={onProceed} disabled={loading} className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70">
        {loading ? 'Processing eSewa payment...' : 'Proceed with eSewa'}
      </button>
    </div>
  )
}

export default EsewaPayment
