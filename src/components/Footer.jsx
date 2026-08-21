import { FiFacebook, FiInstagram, FiMail, FiPhone, FiTwitter } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="border-t border-red-100 bg-white/95">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 font-brand text-[25px] font-extrabold text-white shadow-[0_7px_16px_rgba(244,63,94,0.27)]" aria-hidden="true">
              F
            </span>
            <div>
            <p className="font-brand text-[25px] font-extrabold leading-[1.05] tracking-[-0.032em]">
              <span className="text-slate-950">Food</span><span className="text-rose-500">Hub</span>
            </p>
            <p className="mt-1 text-[11px] font-medium leading-none tracking-[0.035em] text-slate-500">Your cravings, delivered.</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
            A polished Nepali food delivery experience built for fast discovery, smooth ordering, and reliable cart persistence.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-900">About</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <a href="/about" className="block hover:text-red-700">About Us</a>
            <a href="/restaurants" className="block hover:text-red-700">Restaurants</a>
            <a href="/cart" className="block hover:text-red-700">Cart</a>
            <a href="/checkout" className="block hover:text-red-700">Checkout</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-900">Contact</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p className="flex items-center gap-2"><FiPhone /> +977 9800000000</p>
            <p className="flex items-center gap-2"><FiMail /> @foodhub.com</p>
          </div>
          <div className="mt-6 flex items-center gap-3 text-lg text-slate-600">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 transition hover:bg-red-100 hover:text-red-700"><FiFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 transition hover:bg-red-100 hover:text-red-700"><FiInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 transition hover:bg-red-100 hover:text-red-700"><FiTwitter /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-red-100 px-4 py-4 text-center text-sm text-slate-500">© 2026 FoodHub. All rights reserved.</div>
    </footer>
  )
}

export default Footer
