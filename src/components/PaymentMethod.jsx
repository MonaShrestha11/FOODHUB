function PaymentMethod({ id, title, description, selected, onSelect, badge, icon }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`flex w-full items-start gap-4 rounded-[1.5rem] border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
        selected ? 'border-red-500 bg-red-50 ring-4 ring-red-100' : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">{icon}</div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-bold text-slate-900">{title}</h4>
          {badge ? <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">{badge}</span> : null}
        </div>
        <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </button>
  )
}

export default PaymentMethod
