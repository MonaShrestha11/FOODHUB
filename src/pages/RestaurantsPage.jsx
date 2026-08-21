import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import RestaurantCard from '../components/RestaurantCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { restaurants } from '../data/mockData.js'

const filters = ['All', 'Open Now', 'Top Rated', 'Fast Delivery', 'Pizza', 'Momo', 'Nepali', 'Indian', 'Chinese', 'Burgers']

function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [activeFilter, setActiveFilter] = useState(searchParams.get('filter') || 'All')

  const filteredRestaurants = useMemo(() => {
    const query = search.trim().toLowerCase()

    return restaurants.filter((restaurant) => {
      const matchesSearch = !query || restaurant.name.toLowerCase().includes(query) || restaurant.cuisine.toLowerCase().includes(query)
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Open Now' && restaurant.isOpen) ||
        (activeFilter === 'Top Rated' && restaurant.rating >= 4.6) ||
        (activeFilter === 'Fast Delivery' && restaurant.deliveryMinutes <= 30) ||
        restaurant.cuisineTags.some((tag) => tag.toLowerCase() === activeFilter.toLowerCase())
      return matchesSearch && matchesFilter
    })
  }, [activeFilter, search])

  const handleSubmit = (event) => {
    event.preventDefault()
    setSearchParams((current) => {
      current.set('search', search)
      if (activeFilter !== 'All') {
        current.set('filter', activeFilter)
      } else {
        current.delete('filter')
      }
      return current
    })
  }

  const handleFilter = (filter) => {
    setActiveFilter(filter)
    setSearchParams((current) => {
      if (search) current.set('search', search)
      else current.delete('search')
      if (filter !== 'All') current.set('filter', filter)
      else current.delete('filter')
      return current
    })
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2.5rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Restaurants</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Explore Restaurants</h1>
        <p className="mt-3 max-w-2xl text-base leading-8 text-slate-600">Find your favorite food from the best restaurants around you.</p>
        <div className="mt-6">
          <SearchBar value={search} onChange={(event) => setSearch(event.target.value)} onSubmit={handleSubmit} placeholder="Search restaurants, cuisines or dishes..." buttonLabel="Search" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button key={filter} type="button" onClick={() => handleFilter(filter)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeFilter === filter ? 'bg-[#A63D4F] text-white shadow-md shadow-[#A63D4F]/20' : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-700'}`}>
              {filter}
            </button>
          ))}
        </div>
      </section>

      {filteredRestaurants.length ? (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </section>
      ) : (
        <EmptyState icon="🍽️" title="No restaurants found" description="Try searching for another restaurant or cuisine." />
      )}
    </div>
  )
}

export default RestaurantsPage
