import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { rooms as baseRooms } from '../data/mockData'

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

function saveRooms(roomsToSave) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(roomsToSave))
  } catch (e) {
    console.error('Failed to save rooms:', e)
  }
}

function getRoomById(id) {
  const allRooms = [...loadSavedRooms(), ...baseRooms]
  return allRooms.find((room) => room.id === id || room.id.toString() === id) ?? null
}

function EditRoomPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const initialRoom = getRoomById(id)
  const [room] = useState(initialRoom)
  const [form, setForm] = useState(() => ({
    unit: initialRoom?.unit ?? '',
    rent: initialRoom?.rent?.toString() ?? '',
  }))
  const [message, setMessage] = useState(() => (initialRoom ? '' : 'Room not found'))

  const handleSave = () => {
    if (!form.unit.trim()) {
      setMessage('Unit name is required')
      return
    }
    if (!form.rent || isNaN(form.rent) || Number(form.rent) <= 0) {
      setMessage('Rent must be a valid positive number')
      return
    }

    const savedRooms = loadSavedRooms()
    const isBaseRoom = baseRooms.some((r) => r.id === room.id)

    if (isBaseRoom) {
      setMessage('Cannot edit base rooms. Create new rooms instead.')
      return
    }

    const updated = savedRooms.map((r) =>
      r.id === room.id ? { ...r, unit: form.unit, rent: Number(form.rent) } : r
    )

    saveRooms(updated)
    setMessage('Room updated successfully')
    setTimeout(() => navigate('/landlord/rooms'), 1500)
  }

  const handleDelete = () => {
    if (!confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
      return
    }

    const savedRooms = loadSavedRooms()
    const isBaseRoom = baseRooms.some((r) => r.id === room.id)

    if (isBaseRoom) {
      setMessage('Cannot delete base rooms.')
      return
    }

    const filtered = savedRooms.filter((r) => r.id !== room.id)
    saveRooms(filtered)
    setMessage('Room deleted successfully')
    setTimeout(() => navigate('/landlord/rooms'), 1500)
  }

  if (!room) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <p className="text-red-600">{message || 'Room not found'}</p>
      </section>
    )
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-card md:p-6">
      <h2 className="display-font text-3xl text-slateInk">Edit Room</h2>
      <p className="mt-1 text-sm text-slate-500">Update room details or delete the room.</p>

      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Unit Name
          <input
            type="text"
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="e.g. A-01"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-700">
          Monthly Rent (KES)
          <input
            type="number"
            value={form.rent}
            onChange={(e) => setForm({ ...form, rent: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2"
            placeholder="e.g. 7000"
          />
        </label>

        <div className="mt-2 space-y-2 rounded-xl bg-slate-50 p-3 md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Room Status</p>
          <div className="grid gap-2 text-sm">
            <div>
              <span className="font-semibold text-slate-700">Status:</span>
              <span className="ml-2 text-slate-600">{room.status}</span>
            </div>
            {room.tenant && room.tenant !== '-' && (
              <div>
                <span className="font-semibold text-slate-700">Tenant:</span>
                <span className="ml-2 text-slate-600">{room.tenant}</span>
              </div>
            )}
          </div>
        </div>
      </form>

      {message && (
        <div
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
            message.includes('deleted') || message.includes('updated')
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {message}
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <button
          onClick={handleSave}
          className="rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white"
        >
          Save Changes
        </button>
        <button
          onClick={() => navigate('/landlord/rooms')}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700"
        >
          Cancel
        </button>
        <button
          onClick={handleDelete}
          className="ml-auto rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white"
        >
          Delete Room
        </button>
      </div>
    </section>
  )
}

export default EditRoomPage
