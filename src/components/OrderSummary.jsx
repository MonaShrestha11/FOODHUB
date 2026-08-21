import { formatCurrency } from '../utils/helpers.js'

function OrderSummary({ title = 'Order Summary', items = [], totals, footer, compact = false }) {
  return (
    <aside className="rounded-[1.75rem] border border-red-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        {compact ? null : <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">NPR</span>}
      </div>

      {items.length ? (
        <div className="mt-5 space-y-3 border-b border-dashed border-slate-200 pb-5">
          {items.map((item) => (
            <div key={`${item.restaurantId}-${item.id}`} className="flex items-start justify-between gap-4 text-sm">
              <div>
                <p className="font-semibold text-slate-900">
                  {item.name} <span className="text-slate-500">× {item.quantity}</span>
                </p>
                <p className="mt-1 text-slate-500">{item.restaurantName}</p>
              </div>
              <p className="font-semibold text-slate-900">{formatCurrency(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-900">{formatCurrency(totals.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Delivery Fee</span>
          <span className="font-semibold text-slate-900">{formatCurrency(totals.deliveryFee)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tax</span>
          <span className="font-semibold text-slate-900">{formatCurrency(totals.tax)}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-[1.25rem] bg-slate-950 px-4 py-4 text-white">
        <span className="text-sm font-medium text-slate-300">Grand Total</span>
        <span className="text-xl font-extrabold">{formatCurrency(totals.grandTotal)}</span>
      </div>

      {footer ? <div className="mt-5">{footer}</div> : null}
    </aside>
  )
}

export default OrderSummary
