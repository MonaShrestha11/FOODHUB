function Loading({ label = 'Loading FoodHub...' }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center rounded-[2rem] border border-red-100 bg-white/85 p-8 shadow-sm backdrop-blur">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-red-200 border-t-red-600" />
        <p className="text-sm font-medium text-slate-600">{label}</p>
      </div>
    </div>
  )
}

export default Loading
