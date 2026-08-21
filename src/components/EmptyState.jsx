function EmptyState({ icon = '🍽️', title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-[2rem] border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12">
      {icon ? <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">{icon}</div> : null}
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{description}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="mt-6 inline-flex items-center justify-center rounded-full bg-[#A63D4F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}

export default EmptyState
