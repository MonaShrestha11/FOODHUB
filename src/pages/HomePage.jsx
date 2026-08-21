import { useMemo, useState } from 'react'
import { FiArrowRight, FiClock } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'
import RestaurantCard from '../components/RestaurantCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { homeCategories, restaurants } from '../data/mockData.js'

function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const featuredRestaurants = useMemo(() => restaurants.slice(0, 4), [])
  const foodCategoryPages = new Set(['Chowmein', 'Indian', 'Chinese', 'Desserts', 'Drinks'])

  const handleSearch = (event) => {
    event.preventDefault()
    navigate(`/restaurants?search=${encodeURIComponent(search)}`)
  }

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] border border-red-100 bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700"><FiClock /> Fast delivery across Kathmandu</div>
          <div className="space-y-4">
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Delicious food, delivered to your door.</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Discover your favorite restaurants and get fresh meals delivered to your doorstep.</p>
          </div>
          <SearchBar value={search} onChange={(event) => setSearch(event.target.value)} onSubmit={handleSearch} placeholder="Search restaurants, cuisines or dishes..." buttonLabel="Search" />
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => navigate('/restaurants')} className="inline-flex items-center gap-2 rounded-full bg-[#A63D4F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">Explore Restaurants <FiArrowRight /></button>
            <span className="rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600"></span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[#fff4ee] p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.18),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.18),_transparent_28%)]" />
          <div className="relative grid gap-4 sm:grid-cols-[1.3fr_0.7fr]">
            <img src={restaurants[0].coverImage} alt="FoodHub featured dishes" className="h-full min-h-[320px] w-full rounded-[1.75rem] object-cover shadow-xl" />
            <div className="flex flex-col gap-4">
              <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">Order quick</p>
                <p className="mt-2 text-3xl font-black text-slate-950">FoodHub</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Premium Nepali food delivery with a clean, fast checkout.</p>
              </div>
              <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-sm">
                <p className="text-sm text-slate-300">Average delivery time</p>
                <p className="mt-2 text-3xl font-black">30 min</p>
                <p className="mt-2 text-sm text-slate-300">Across Kathmandu Valley</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-950">Popular categories</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Find a favourite for every kind of craving.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {homeCategories.map((category) => (
            <CategoryCard
              key={category.name}
              {...category}
              onClick={() => navigate(foodCategoryPages.has(category.name) ? `/foods?category=${encodeURIComponent(category.name)}` : `/restaurants?search=${encodeURIComponent(category.name)}`)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Featured</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Featured restaurants</h2>
          </div>
          <button type="button" onClick={() => navigate('/restaurants')} className="hidden rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#701622] sm:inline-flex">Browse all</button>
        </div>
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {featuredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-10 text-white sm:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-300">Hungry?</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Hungry? Let FoodHub bring it to you.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Order from trusted Nepali favourites, keep your cart saved, and check out with smooth payment selection.</p>
          </div>
          <div className="flex lg:justify-end">
            <button type="button" onClick={() => navigate('/restaurants')} className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-red-100">Order Now</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
