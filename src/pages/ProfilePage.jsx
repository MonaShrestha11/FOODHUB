import { useState } from 'react'
import { FiCheck, FiEdit2, FiMail, FiMapPin, FiPhone, FiShoppingBag, FiUser } from 'react-icons/fi'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const initialForm = { name: '', email: '', phone: '', address: '' }

function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState(() => ({ ...initialForm, ...user }))

  if (!user) return <Navigate to="/login" replace state={{ from: '/profile' }} />

  const submit = (event) => {
    event.preventDefault()
    updateProfile(form)
    setEditing(false)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2500)
  }

  const updateField = (field) => (event) => setForm({ ...form, [field]: event.target.value })
  const initials = user.name?.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'FH'

  return (
    <div className="mx-auto max-w-5xl">
      <section className="overflow-hidden rounded-[2.5rem] border border-red-100 bg-white shadow-sm">
        <div className="h-32 bg-[linear-gradient(115deg,_#b91c1c,_#ef4444_52%,_#f97316)] sm:h-40" />
        <div className="px-6 pb-8 sm:px-10 sm:pb-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="-mt-14 flex items-end gap-4 sm:-mt-16 sm:gap-5">
              <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] border-4 border-white bg-slate-950 text-3xl font-black text-white shadow-lg sm:h-32 sm:w-32">{initials}</div>
              <div className="pb-1">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">FoodHub account</p>
                <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">{user.name}</h1>
              </div>
            </div>
            <button type="button" onClick={() => { setEditing((value) => !value); setSaved(false) }} className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-50">
              <FiEdit2 /> {editing ? 'Cancel editing' : 'Edit profile'}
            </button>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-600">Keep your details up to date for a faster, smoother checkout whenever hunger strikes.</p>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
        <section className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-700">Personal details</p><h2 className="mt-1 text-2xl font-black text-slate-950">Your profile</h2></div>
            {saved ? <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700"><FiCheck /> Saved</span> : null}
          </div>
          <form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field icon={FiUser} label="Full name" value={form.name} onChange={updateField('name')} disabled={!editing} />
            <Field icon={FiMail} label="Email address" type="email" value={form.email} onChange={updateField('email')} disabled={!editing} />
            <Field icon={FiPhone} label="Phone number" value={form.phone} onChange={updateField('phone')} disabled={!editing} placeholder="Add your phone number" />
            <Field icon={FiMapPin} label="Delivery address" value={form.address} onChange={updateField('address')} disabled={!editing} placeholder="Add your address" />
            {editing ? <div className="sm:col-span-2 flex justify-end"><button type="submit" className="rounded-full bg-[#A63D4F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#701622]">Save changes</button></div> : null}
          </form>
        </section>

        <aside className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl text-red-200"><FiShoppingBag /></div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-red-200">Ready to order?</p>
          <h2 className="mt-2 text-2xl font-black">Find your next favourite meal.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">Browse nearby restaurants and enjoy the dishes you love, delivered to your door.</p>
          <button type="button" onClick={() => navigate('/restaurants')} className="mt-7 w-full rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-red-50">Explore restaurants</button>
        </aside>
      </div>
    </div>
  )
}

function Field({ icon: Icon, label, disabled, ...inputProps }) {
  return <label className="block space-y-2"><span className="text-sm font-bold text-slate-700">{label}</span><span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-red-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-red-100"><Icon className="shrink-0 text-red-600" /><input {...inputProps} disabled={disabled} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-400 disabled:cursor-default disabled:text-slate-700" /></span></label>
}

export default ProfilePage
