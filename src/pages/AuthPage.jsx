import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function AuthPage({ mode }) {
  const isSignUp = mode === 'signup'
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSignUp && !form.name.trim()) return setError('Please enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email address.')
    if (form.password.length < 6) return setError('Password must contain at least 6 characters.')
    signIn(form)
    navigate(location.state?.from || '/checkout', { replace: true })
  }

  return (
    <div className="mx-auto max-w-md rounded-[2.5rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">FoodHub account</p>
      <h1 className="mt-3 text-3xl font-black text-slate-950">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">{isSignUp ? 'Sign up to save your details and place orders.' : 'Log in to continue with your order.'}</p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        {isSignUp ? <label className="block space-y-2"><span className="text-sm font-semibold text-slate-700">Full name</span><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-red-300 focus:ring-4 focus:ring-red-100" placeholder="Your name" /></label> : null}
        <label className="block space-y-2"><span className="text-sm font-semibold text-slate-700">Email</span><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-red-300 focus:ring-4 focus:ring-red-100" placeholder="you@example.com" /></label>
        <label className="block space-y-2"><span className="text-sm font-semibold text-slate-700">Password</span><input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-red-300 focus:ring-4 focus:ring-red-100" placeholder="At least 6 characters" /></label>
        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
        <button type="submit" className="w-full rounded-full bg-[#A63D4F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#701622]">{isSignUp ? 'Create account' : 'Log in'}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">{isSignUp ? 'Already have an account?' : "Don't have an account?"} <Link to={isSignUp ? '/login' : '/signup'} className="font-bold text-red-700 hover:underline">{isSignUp ? 'Log in' : 'Sign up'}</Link></p>
    </div>
  )
}

export default AuthPage
