import { useState } from 'react'
import { FiMenu, FiUser, FiX } from 'react-icons/fi'
import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext.jsx'
import { clearCart } from '../store/cartReducer.js'

const navLinkClass = ({ isActive }) =>
  `inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-all duration-200 ease-out ${isActive ? 'bg-rose-50 text-slate-900' : 'text-slate-700 hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]'}`

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, signOut } = useAuth()
  const cartCount = useSelector((state) => state.cart.items.reduce((count, item) => count + item.quantity, 0))

  const handleSignOut = () => {
    dispatch(clearCart())
    signOut()
  }

  return (
    <header className="font-navbar fixed inset-x-0 top-0 z-50 border-b border-rose-100/70 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2.5" aria-label="FoodHub home">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 font-brand text-[25px] font-extrabold text-white shadow-[0_7px_16px_rgba(244,63,94,0.27)]" aria-hidden="true">
            F
          </span>
          <div>
            <p className="font-brand text-[25px] font-extrabold leading-[1.05] tracking-[-0.032em]">
              <span className="text-slate-950">Food</span><span className="text-rose-500">Hub</span>
            </p>
            <p className="mt-1 text-[11px] font-medium leading-none tracking-[0.035em] text-slate-500">Your cravings, delivered.</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1.5 md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/restaurants" className={navLinkClass}>
            Restaurants
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            Cart{cartCount > 0 ? ` ${cartCount}` : ''}
          </NavLink>
          {user ? (<>
            <NavLink
              to="/profile"
              className={({ isActive }) => `inline-flex h-10 w-10 items-center justify-center rounded-full text-lg transition-all duration-200 ease-out ${isActive ? 'bg-rose-50 text-slate-900' : 'text-slate-700 hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]'}`}
              aria-label="Profile"
              title="Profile"
            >
              <FiUser />
            </NavLink>
            <button type="button" onClick={handleSignOut} className="inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-slate-700 transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]">Log out</button>
          </>) : (
            <>
              <button type="button" onClick={() => navigate('/login')} className="inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-slate-700 transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]">Log in</button>
              <NavLink to="/signup" className="inline-flex h-10 items-center rounded-full bg-[#A63D4F] px-4 text-sm font-semibold !text-white shadow-sm transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-[#701622] active:scale-[0.98]">Sign up</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {user ? <NavLink to="/profile" className={({ isActive }) => `inline-flex h-10 w-10 items-center justify-center rounded-full text-lg transition-all duration-200 ease-out ${isActive ? 'bg-rose-50 text-slate-900' : 'text-slate-700 hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]'}`} aria-label="Profile"><FiUser /></NavLink> : null}
          <NavLink to="/cart" className="inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-slate-700 transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]">
            Cart{cartCount > 0 ? ` ${cartCount}` : ''}
          </NavLink>
          <button type="button" onClick={() => setMenuOpen((current) => !current)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-100 bg-white text-xl text-slate-700 transition-all duration-200 ease-out hover:scale-[1.02] hover:border-rose-200 hover:bg-rose-50 hover:text-slate-950 active:scale-[0.98]" aria-label="Toggle menu">
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <div className={`border-t border-rose-100/70 bg-white/95 px-4 pb-4 md:hidden ${menuOpen ? 'block' : 'hidden'}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-2 pt-4">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/restaurants" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Restaurants
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Cart{cartCount > 0 ? ` ${cartCount}` : ''}
          </NavLink>
          {user ? <><NavLink to="/profile" onClick={() => setMenuOpen(false)} className={navLinkClass}>Profile</NavLink><button type="button" onClick={() => { handleSignOut(); setMenuOpen(false) }} className={navLinkClass}>Log out</button></> : <><NavLink to="/login" onClick={() => setMenuOpen(false)} className={navLinkClass}>Log in</NavLink><NavLink to="/signup" onClick={() => setMenuOpen(false)} className="inline-flex h-10 items-center rounded-full bg-[#A63D4F] px-4 text-sm font-semibold !text-white transition hover:bg-[#701622]">Sign up</NavLink></>}
        </div>
      </div>
    </header>
  )
}

export default Navbar
