import { useMemo, useState } from 'react'

const STORAGE_KEY = 'rms:rooms'

function loadSavedRooms() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveRooms(rooms) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms))
}

function makeRoomUnit(prefix, number, padding) {
  const numeric = String(number).padStart(padding, '0')
  return `${prefix}-${numeric}`
}

function AddRoomsPage() {
  const [form, setForm] = useState({
    blockPrefix: 'A',
    startNumber: '6',
    quantity: '10',
    rent: '7000',
    numberPadding: '2',
  })
  const [status, setStatus] = useState('')
  const [savedRooms, setSavedRooms] = useState(() => loadSavedRooms())

  const previewRooms = useMemo(() => {
    const quantity = Number(form.quantity || 0)
    const start = Number(form.startNumber || 0)
    const pad = Number(form.numberPadding || 2)
    if (!quantity || !start) return []

    return Array.from({ length: quantity }, (_, index) => ({
      unit: makeRoomUnit(form.blockPrefix.trim().toUpperCase(), start + index, pad),
      rent: Number(form.rent || 0),
    }))
  }, [form])

  const handleSubmit = (event) => {
    event.preventDefault()

    const roomsToAdd = previewRooms.map((room) => ({
      id: crypto.randomUUID(),
      unit: room.unit,
      rent: room.rent,
      status: 'Vacant',
      tenant: '-',
      paymentStatus: 'N/A',
      dueAmount: 0,
      source: 'manual',
      createdAt: new Date().toISOString(),
    }))

    const nextRooms = [...roomsToAdd, ...savedRooms]
    saveRooms(nextRooms)
    setSavedRooms(nextRooms)
    setStatus(`Added ${roomsToAdd.length} room(s) successfully.`)
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Rooms</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">Add new rooms</h2>
        <p className="mt-1 text-sm text-slate-500">Create room records first so they can later be assigned to tenants and tracked on the dashboard.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Room creation form</h3>
          <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Block / Prefix
              <input
                value={form.blockPrefix}
                onChange={(event) => setForm({ ...form, blockPrefix: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="A"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Starting Room Number
              <input
                type="number"
                value={form.startNumber}
                onChange={(event) => setForm({ ...form, startNumber: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="6"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Number of Rooms
              <input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(event) => setForm({ ...form, quantity: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="10"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Rent per Room (KES)
              <input
                type="number"
                value={form.rent}
                onChange={(event) => setForm({ ...form, rent: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="7000"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Number Padding
              <input
                type="number"
                min="1"
                max="3"
                value={form.numberPadding}
                onChange={(event) => setForm({ ...form, numberPadding: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="2"
              />
            </label>

            <div className="md:col-span-2 flex flex-wrap gap-3">
              <button type="submit" className="rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white">
                Save Rooms
              </button>
              <p className="self-center text-sm text-slate-500">
                Preview: {previewRooms.slice(0, 3).map((room) => room.unit).join(', ')}{previewRooms.length > 3 ? '...' : ''}
              </p>
            </div>
          </form>

          {status ? <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{status}</div> : null}
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Saved rooms preview</h3>
          <p className="mt-1 text-sm text-slate-500">These rooms will appear in the Rooms page immediately.</p>

          <div className="mt-4 max-h-[56vh] space-y-3 overflow-auto pr-1">
            {savedRooms.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">No rooms added yet.</div>
            ) : (
              savedRooms.map((room) => (
                <div key={room.id} className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-slateInk">{room.unit}</p>
                  <p className="mt-1 text-sm text-slate-500">Rent: {room.rent} KES</p>
                  <p className="mt-1 text-sm text-slate-500">Status: {room.status}</p>
                </div>
              ))
            )}
          </div>
        </article>
      </div>
    </section>
  )
}

export default AddRoomsPage
