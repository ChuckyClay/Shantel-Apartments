import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const TENANT_STORAGE_KEY = 'rms:tenants'
const DEFAULT_PASSWORD = 'shantel'

function loadTenants() {
  try {
    const raw = window.localStorage.getItem(TENANT_STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '', role: 'landlord' })
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required')
      return
    }

    if (form.role === 'tenant') {
      const tenant = loadTenants().find(
        (entry) =>
          entry.loginEmail === form.email.trim() &&
          (entry.password === form.password.trim() || form.password.trim() === DEFAULT_PASSWORD)
      )

      if (!tenant) {
        setError('Invalid tenant credentials. Use the default password "shantel" or your custom password.')
        return
      }

      login({
        email: tenant.loginEmail,
        role: 'tenant',
        name: tenant.name,
      })
      navigate('/tenant/portal')
      return
    }

    setError('')
    login({
      email: form.email,
      role: form.role,
      name: form.role === 'landlord' ? 'Landlord Admin' : 'Tenant User',
    })
    navigate(form.role === 'landlord' ? '/landlord/dashboard' : '/tenant/portal')
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 md:px-6">
      <section className="grid w-full gap-8 overflow-hidden rounded-3xl bg-white shadow-card md:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-slateInk p-8 text-white md:p-12">
            <h1 className="display-font text-2xl text-sunrise">Shantel Apartments</h1>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sunrise">Rental management system</p>
          <h1 className="display-font mt-4 text-4xl leading-tight md:text-6xl">
            Landlord and tenant access from one secure entry point.
          </h1>
            <p className="mt-5 max-w-3xl text-base md:text-lg">This is a simple login page not yet linked to the database and backend.</p>
        </div>

        <div className="p-8 md:p-12">
          <h2 className="display-font text-3xl text-slateInk">Sign in</h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block space-y-2 text-sm font-semibold text-slate-700">
              Role
              <select
                value={form.role}
                onChange={(event) => setForm({ ...form, role: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none transition focus:border-slateInk"
              >
                <option value="landlord">Landlord</option>
                <option value="tenant">Tenant</option>
              </select>
            </label>

            <label className="block space-y-2 text-sm font-semibold text-slate-700">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none transition focus:border-slateInk"
                placeholder="name@example.com"
              />
            </label>

            <label className="block space-y-2 text-sm font-semibold text-slate-700">
              Password
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none transition focus:border-slateInk"
                placeholder="Enter password"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white transition hover:translate-y-[-1px]"
            >
              Continue
            </button>

            {error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : null}
          </form>
        </div>
      </section>
    </div>
  )
}

export default LoginPage
