import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import MenuItem from '../components/MenuItem.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { restaurants } from '../data/mockData.js'
import { addToCart } from '../store/cartReducer.js'

function FoodCategoryPage() {
  const [searchParams] = useSearchParams()
  const dispatch = useDispatch()
  const category = searchParams.get('category') || 'Food'

  const foods = useMemo(() => {
    const selected = category.toLowerCase()

    return restaurants.flatMap((restaurant) =>
      restaurant.items
        .filter((item) => {
          if (selected === 'chowmein' || selected === 'chinese') return item.name.toLowerCase().includes('chowmein')
          if (selected === 'indian' || selected === 'thakali' || selected === 'newari') return restaurant.cuisineTags.some((tag) => tag.toLowerCase() === selected)
          return item.category.toLowerCase() === selected
        })
        .map((item) => ({ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name })),
    )
  }, [category])

  const handleAdd = async (item) => {
    dispatch(addToCart(item))
    await Swal.fire({ title: 'Added to cart', text: `${item.name} is now in your cart.`, icon: 'success', timer: 1200, showConfirmButton: false })
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2.5rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Category</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">{category} food</h1>
        <p className="mt-3 text-slate-600">Choose a dish and add it to your cart.</p>
      </section>

      {foods.length ? (
        <section className="space-y-4">
          {foods.map((item) => (
            <div key={`${item.restaurantId}-${item.id}`} className="space-y-2">
              <p className="text-sm font-semibold text-slate-500">From {item.restaurantName}</p>
              <MenuItem item={item} onAdd={handleAdd} />
            </div>
          ))}
        </section>
      ) : (
        <EmptyState icon="🍽️" title="No food found" description={`There are no ${category} dishes available yet.`} />
      )}
    </div>
  )
}

export default FoodCategoryPage
