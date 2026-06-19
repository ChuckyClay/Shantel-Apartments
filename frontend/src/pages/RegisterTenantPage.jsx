import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { rooms as baseRooms } from '../data/mockData'

const STORAGE_KEY = 'rms:tenants'
const DEFAULT_PASSWORD = 'shantel'

function loadSavedTenants() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveTenant(tenant) {
  const current = loadSavedTenants()
  const next = [tenant, ...current]
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

function RegisterTenantPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    nationalId: '',
    room: '',
    startDate: '',
    depositPaid: '',
    nextOfKinName: '',
    nextOfKinPhone: '',
    nextOfKinRelation: '',
  })
  const [saved, setSaved] = useState(() => loadSavedTenants())
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.email || !form.nationalId || !form.room || !form.startDate || !form.depositPaid || !form.nextOfKinName || !form.nextOfKinPhone) {
      setMessage('All fields are required (name, phone, email, ID, room, start date, deposit, and next of kin)')
      return
    }

    const tenant = {
      id: uuidv4(),
      name: form.name,
      phone: form.phone,
      email: form.email,
      nationalId: form.nationalId,
      loginEmail: form.email,
      defaultPassword: DEFAULT_PASSWORD,
      password: DEFAULT_PASSWORD,
      mustChangePassword: true,
      room: form.room,
      startDate: form.startDate,
      depositPaid: parseFloat(form.depositPaid),
      nextOfKinName: form.nextOfKinName,
      nextOfKinPhone: form.nextOfKinPhone,
      nextOfKinRelation: form.nextOfKinRelation,
      createdAt: new Date().toISOString(),
    }

    saveTenant(tenant)
    setSaved((s) => [tenant, ...s])
    setMessage(`Tenant registered successfully. Login email: ${tenant.email} | Default password: ${DEFAULT_PASSWORD}`)
    setForm({ name: '', phone: '', email: '', nationalId: '', room: '', startDate: '', depositPaid: '', nextOfKinName: '', nextOfKinPhone: '', nextOfKinRelation: '' })
    window.setTimeout(() => setMessage(''), 3000)
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-card md:p-6">
      <h2 className="display-font text-3xl text-slateInk">Register Tenant</h2>
      <p className="mt-1 text-sm text-slate-500">Register tenant and assign a room in one step. Tenants log in with email and default password 'shantel'.</p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Full Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="e.g. Brian Otieno"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Phone Number
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="+254 7xx xxx xxx"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Email
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="tenant@mail.com"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          National ID
          <input
            value={form.nationalId}
            onChange={(e) => setForm({ ...form, nationalId: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="ID Number"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Assign Room
          <select
            value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
          >
            <option value="">-- select vacant room --</option>
            {baseRooms.filter((r) => r.status === 'Vacant').map((r) => (
              <option key={r.id} value={r.unit}>
                {r.unit} - {r.rent} KES/month
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Start Date
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Deposit Paid / Starting Amount (KES)
          <input
            type="number"
            value={form.depositPaid}
            onChange={(e) => setForm({ ...form, depositPaid: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="e.g. 7000"
          />
        </label>

        <div className="rounded-2xl border border-slate-200 p-4 md:col-span-2">
          <p className="text-sm font-bold text-slateInk">Next of kin / emergency contact</p>
          <p className="mt-1 text-xs text-slate-500">Add a reliable contact for rent issues, emergencies, or relocation.</p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Full Name
              <input
                value={form.nextOfKinName}
                onChange={(e) => setForm({ ...form, nextOfKinName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="e.g. Mary Otieno"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Phone Number
              <input
                value={form.nextOfKinPhone}
                onChange={(e) => setForm({ ...form, nextOfKinPhone: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="+254 7xx xxx xxx"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700 md:col-span-2">
              Relationship
              <input
                value={form.nextOfKinRelation}
                onChange={(e) => setForm({ ...form, nextOfKinRelation: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="e.g. Sister, Brother, Parent"
              />
            </label>
          </div>
        </div>

        <button type="submit" className="md:col-span-2 mt-2 rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white">
          Save Tenant
        </button>
      </form>

      {message ? <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</div> : null}

      <div className="mt-6">
        <h3 className="text-lg font-bold text-slateInk">Recently registered tenants</h3>
        <div className="mt-3 grid gap-3">
          {saved.map((t) => (
            <div key={t.id} className="rounded-xl border border-slate-200 p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-slate-500">{new Date(t.createdAt).toLocaleString()}</p>
              </div>
              <p className="mt-1 text-sm text-slate-600">Phone: {t.phone}</p>
              <p className="mt-1 text-sm text-slate-600">ID: {t.nationalId}</p>
              <p className="mt-1 text-sm text-slate-600">Room: {t.room || 'Not assigned'}</p>
              <p className="mt-1 text-sm text-slate-600">Start Date: {new Date(t.startDate).toLocaleDateString() || 'Not provided'}</p>
              <p className="mt-1 text-sm text-slate-600">Deposit Paid: {t.depositPaid ? `${t.depositPaid.toLocaleString()} KES` : 'Not provided'}</p>
              <p className="mt-1 text-sm text-slate-600">Next of kin: {t.nextOfKinName || 'Not provided'}</p>
              <p className="mt-1 text-sm text-slate-600">Emergency phone: {t.nextOfKinPhone || 'Not provided'}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RegisterTenantPage
