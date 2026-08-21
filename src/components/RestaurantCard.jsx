import { FiClock, FiStar } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

function RestaurantCard({ restaurant }) {
  const navigate = useNavigate()

  return (
    <article className="group overflow-hidden rounded-[1.8rem] border border-red-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            restaurant.isOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {restaurant.isOpen ? 'Open Now' : 'Closed'}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{restaurant.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{restaurant.cuisine}</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
            <FiStar />
            {restaurant.rating}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 font-medium">
            <FiClock />
            {restaurant.deliveryTime}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate(`/restaurants/${restaurant.id}`)}
          className="w-full rounded-full bg-[#A63D4F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]"
        >
          View Menu
        </button>
      </div>
    </article>
  )
}

export default RestaurantCard
