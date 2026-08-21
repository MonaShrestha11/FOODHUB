import { useMemo } from 'react'
import { FiClock, FiMapPin, FiStar } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Swal from 'sweetalert2'
import MenuItem from '../components/MenuItem.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { restaurants } from '../data/mockData.js'
import { addToCart } from '../store/cartReducer.js'
import { groupMenuItems } from '../utils/helpers.js'

const sectionOrder = ['Popular', 'Momo', 'Pizza', 'Main Course', 'Burgers', 'Drinks', 'Desserts']

function MenuPage() {
  const { restaurantId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const restaurant = useMemo(() => restaurants.find((entry) => entry.id === restaurantId), [restaurantId])

  if (!restaurant) {
    return (
      <EmptyState icon="🏪" title="Restaurant not found" description="The menu you are looking for is unavailable." actionLabel="Back to Restaurants" onAction={() => navigate('/restaurants')} />
    )
  }

  const groupedItems = groupMenuItems(restaurant.items)

  const handleAdd = async (item) => {
    dispatch(addToCart({ id: item.id, name: item.name, image: item.image, price: item.price, restaurantId: restaurant.id, restaurantName: restaurant.name }))
    await Swal.fire({ title: 'Added to cart', text: `${item.name} is now in your cart.`, icon: 'success', timer: 1200, showConfirmButton: false })
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2.5rem] border border-red-100 bg-white shadow-sm">
        <div className="relative h-64 sm:h-80">
          <img src={restaurant.coverImage} alt={restaurant.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl text-white">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">{restaurant.isOpen ? 'Open Now' : 'Closed'}</div>
                <h1 className="text-3xl font-black sm:text-4xl">{restaurant.name}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-100 sm:text-base">{restaurant.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm font-semibold text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"><FiStar /> {restaurant.rating}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"><FiClock /> {restaurant.deliveryTime}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur"><FiMapPin /> Kathmandu</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid gap-5 p-6 sm:grid-cols-3 sm:p-8">
          <div className="rounded-[1.4rem] bg-red-50 p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">Cuisine</p><p className="mt-2 text-lg font-bold text-slate-900">{restaurant.cuisine}</p></div>
          <div className="rounded-[1.4rem] bg-slate-50 p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Delivery time</p><p className="mt-2 text-lg font-bold text-slate-900">{restaurant.deliveryTime}</p></div>
          <div className="rounded-[1.4rem] bg-emerald-50 p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Status</p><p className="mt-2 text-lg font-bold text-slate-900">{restaurant.isOpen ? 'Open Now' : 'Closed'}</p></div>
        </div>
      </section>

      <section className="space-y-6">
        {sectionOrder.map((section) =>
          groupedItems[section] ? (
            <div key={section} className="space-y-4">
              <h2 className="text-2xl font-black text-slate-950">{section}</h2>
              <div className="grid gap-4">
                {groupedItems[section].map((item) => (
                  <MenuItem key={item.id} item={item} onAdd={handleAdd} />
                ))}
              </div>
            </div>
          ) : null,
        )}
      </section>
    </div>
  )
}

export default MenuPage
