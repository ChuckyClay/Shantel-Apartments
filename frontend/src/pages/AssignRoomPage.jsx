import { useState } from 'react'
import { rooms } from '../data/mockData'

const TENANT_STORAGE_KEY = 'rms:tenants'

function loadTenants() {
  try {
    const raw = window.localStorage.getItem(TENANT_STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function AssignRoomPage() {
  const [tenants] = useState(() => loadTenants())
  const [form, setForm] = useState({ tenantId: '', roomUnit: '', startDate: '', deposit: '' })
  const [message, setMessage] = useState('')
  const vacantRooms = rooms.filter((room) => room.status === 'Vacant')

  const handleAssign = () => {
    if (!form.tenantId || !form.roomUnit) {
      setMessage('Select tenant and room')
      return
    }

    setMessage('Room assigned (demo)')
    window.setTimeout(() => setMessage(''), 2500)
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-card md:p-6">
      <h2 className="display-font text-3xl text-slateInk">Assign Room</h2>
      <p className="mt-1 text-sm text-slate-500">
        After tenant registration, assign only a vacant room and create the lease.
      </p>

      <form className="mt-5 grid gap-4 md:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Select Tenant
          <select
            value={form.tenantId}
            onChange={(event) => setForm({ ...form, tenantId: event.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
          >
            <option value="">-- select tenant --</option>
            {tenants.map((tenant) => (
              <option key={tenant.id} value={tenant.id}>
                {tenant.name} — {tenant.phone}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Select Vacant Room
          <select
            value={form.roomUnit}
            onChange={(event) => setForm({ ...form, roomUnit: event.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
          >
            <option value="">-- select room --</option>
            {vacantRooms.map((room) => (
              <option key={room.id} value={room.unit}>
                {room.unit} — {room.rent} KES
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Start Date
          <input
            type="date"
            value={form.startDate}
            onChange={(event) => setForm({ ...form, startDate: event.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Deposit Paid (KES)
          <input
            value={form.deposit}
            onChange={(event) => setForm({ ...form, deposit: event.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="e.g. 7000"
          />
        </label>

        <div className="md:col-span-2">
          <button
            type="button"
            onClick={handleAssign}
            className="rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white"
          >
            Assign Room and Create Lease
          </button>
          {message ? <div className="mt-3 text-sm text-amber-700">{message}</div> : null}
        </div>
      </form>
    </section>
  )
}

export default AssignRoomPage
