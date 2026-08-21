import { FiSearch } from 'react-icons/fi'

function SearchBar({ value, onChange, onSubmit, placeholder, buttonLabel = 'Search' }) {
  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label className="relative flex-1">
        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-full border border-red-100 bg-white px-12 py-4 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-red-300 focus:ring-4 focus:ring-red-100"
        />
      </label>
      <button type="submit" className="rounded-full bg-[#A63D4F] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#701622]">
        {buttonLabel}
      </button>
    </form>
  )
}

export default SearchBar
