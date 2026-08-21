import { FiPlus } from 'react-icons/fi'
import { formatCurrency } from '../utils/helpers.js'

function MenuItem({ item, onAdd }) {
  return (
    <article className="group flex min-h-[162px] w-full max-w-[778px] overflow-hidden rounded-[1.5rem] border border-red-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-[162px]">
      <div className="w-32 shrink-0 sm:w-[162px]">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-slate-900">{item.name}</h4>
              <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
            </div>
            <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-700">
              {formatCurrency(item.price)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onAdd(item)}
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#A63D4F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#701622]"
        >
          <FiPlus />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
export default MenuItem
