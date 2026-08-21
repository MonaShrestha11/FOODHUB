const categoryDetails = {
  Momo: { image: '/Momo.jpg', description: 'Nepali favourite' },
  Pizza: { image: '/piza.jpg', description: 'Hot & cheesy' },
  Burgers: { image: '/Chicken%20Burger.jpg', description: 'Classic bites' },
  Thakali: { image: '/thakali.jpg', description: 'Comforting sets' },
  Newari: { image: '/newari.jpg', description: 'Local classics' },
  Chowmein: { image: '/chowein.jpg', description: 'Wok-tossed noodles' },
  Indian: { image: '/Biryani.jpg', description: 'Rich & aromatic' },
  Chinese: { image: '/chowein.jpg', description: 'Wok favourites' },
  Desserts: { image: '/brownie.jpg', description: 'Sweet endings' },
  Drinks: { image: '/lassi.jpg', description: 'Chilled refreshers' },
}

function CategoryCard({ name, onClick }) {
  const { image, description } = categoryDetails[name]

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-28 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-rose-200 hover:bg-rose-50/40 hover:shadow-[0_12px_24px_rgba(15,23,42,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
    >
      <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[1.1rem] bg-stone-100">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
      </div>
      <div className="min-w-0">
        <p className="text-[15px] font-bold text-slate-900 transition-colors duration-200 group-hover:text-red-600">{name}</p>
        <p className="mt-1 text-xs font-medium leading-5 text-slate-500">{description}</p>
      </div>
    </button>
  )
}

export default CategoryCard
