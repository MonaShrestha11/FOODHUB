import { FiShield } from 'react-icons/fi'

function KhaltiPayment({ amount, loading, onProceed }) {
  return (
    <div className="rounded-[1.5rem] border border-purple-100 bg-[#f7f0ff] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-700">Khalti Payment</p>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Khalti checkout</h4>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">Secure demo</span>
      </div>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2 font-medium text-slate-700"><FiShield className="text-purple-600" /> FoodHub order amount: <span className="font-bold text-slate-900">Rs. {amount.toLocaleString('en-IN')}</span></p>
        <p>Payment method: Khalti</p>
        <p>Amount: Rs. {amount.toLocaleString('en-IN')}</p>
      </div>
      <button type="button" onClick={onProceed} disabled={loading} className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-70">
        {loading ? 'Processing Khalti payment...' : 'Proceed with Khalti'}
      </button>
    </div>
  )
}

export default KhaltiPayment
