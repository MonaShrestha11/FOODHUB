import { FiArrowRight, FiClock, FiHeart, FiMapPin, FiShield, FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const values = [
  {
    icon: FiHeart,
    title: 'Made for food lovers',
    description: 'We make it simple to discover the familiar flavours and exciting new dishes you are craving.',
  },
  {
    icon: FiClock,
    title: 'Respect for your time',
    description: 'Clear menus, a smooth cart, and a focused checkout keep every order moving without the fuss.',
  },
  {
    icon: FiShield,
    title: 'Care in every order',
    description: 'We are building a dependable experience that helps customers order with confidence.',
  },
]

function AboutPage() {
  const navigate = useNavigate()

  return (
    <div className="space-y-16">
      <section className="overflow-hidden rounded-[2.5rem] border border-red-100 bg-white shadow-sm">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-7 sm:p-10 lg:p-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
              <FiMapPin /> Kathmandu Valley, Nepal
            </div>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-red-700">About FoodHub</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Good food should feel easy.</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              FoodHub brings the restaurants and dishes you love closer to home. We are creating a warm, reliable way to explore local favourites and place an order in just a few taps.
            </p>
            <button type="button" onClick={() => navigate('/restaurants')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A63D4F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">
              Explore restaurants <FiArrowRight />
            </button>
          </div>
          <div className="relative min-h-72 bg-slate-950 p-7 sm:p-10 lg:p-14">
            <img src="/thakali.jpg" alt="A traditional Nepali meal" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(2,6,23,0.08)_0%,_rgba(2,6,23,0.08)_36%,_rgba(2,6,23,0.88)_100%)]" />
            <div className="relative flex h-full flex-col justify-between gap-10 text-white">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950/55 text-2xl backdrop-blur-sm"><FiUsers /></div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-200">Our purpose</p>
                <p className="mt-3 max-w-md text-2xl font-bold leading-9 sm:text-3xl">To make every meal feel like a little moment to look forward to.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {values.map(({ icon: Icon, title, description }) => (
          <article key={title} className="rounded-[2rem] border border-red-100 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-xl text-red-700"><Icon /></div>
            <h2 className="mt-6 text-xl font-black text-slate-950">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[2.5rem] bg-[#fff1ea] px-7 py-10 sm:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">A local table, online</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Built around the way Kathmandu eats.</h2>
          </div>
          <p className="text-base leading-8 text-slate-600">From comforting momos and thakali sets to pizza nights and sweet treats, FoodHub is designed to make local food discovery feel personal. We connect hungry people with restaurants worth returning to.</p>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
