import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StatusPill from '../components/StatusPill'
import { rooms as baseRooms } from '../data/mockData'
import { formatKes } from '../utils/formatters'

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
  } catch (error) {
    console.error('Failed to save rooms:', error)
  }
}

function mergeRooms(savedRooms) {
  const savedById = new Map(savedRooms.map((room) => [String(room.id), room]))
  const baseMerged = baseRooms.map((room) => savedById.get(String(room.id)) ?? room)
  const customRooms = savedRooms.filter(
    (room) => !baseRooms.some((baseRoom) => String(baseRoom.id) === String(room.id))
  )

  return [...baseMerged, ...customRooms]
}

function RoomsPage() {
  const navigate = useNavigate()
  const [savedRooms, setSavedRooms] = useState(loadSavedRooms())
  const [message, setMessage] = useState('')
  const rooms = mergeRooms(savedRooms)
  const occupiedRooms = rooms.filter((room) => room.status === 'Occupied')
  const paidRooms = occupiedRooms.filter((room) => room.paymentStatus === 'Paid')
  const dueRooms = occupiedRooms.filter((room) => room.paymentStatus === 'Due')

  const handleRemoveTenant = (room) => {
    if (!window.confirm(`Remove ${room.tenant} from ${room.unit}?`)) {
      return
    }

    const existing = savedRooms.find((savedRoom) => String(savedRoom.id) === String(room.id))
    const updatedRoom = {
      ...(existing ?? room),
      status: 'Vacant',
      tenant: '-',
      paymentStatus: 'N/A',
      dueAmount: 0,
    }

    const updated = existing
      ? savedRooms.map((savedRoom) => (String(savedRoom.id) === String(room.id) ? updatedRoom : savedRoom))
      : [...savedRooms, updatedRoom]

    saveRooms(updated)
    setSavedRooms(updated)
    setMessage(`${room.tenant} removed from ${room.unit}`)
    window.setTimeout(() => setMessage(''), 2500)
  }

  return (
    <section className="space-y-6">
      <article className="rounded-2xl bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="display-font text-3xl text-slateInk">All Rooms</h2>
            <p className="text-sm text-slate-500">
              Landlord creates all rooms first, then assigns vacant rooms to new tenants.
            </p>
          </div>
          <Link to="/landlord/rooms/new" className="rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white">
            Add Rooms
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-emerald-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Paid occupied rooms</p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-700">{paidRooms.length}</p>
          </div>
          <div className="rounded-xl bg-amber-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Due occupied rooms</p>
            <p className="mt-1 text-2xl font-extrabold text-amber-700">{dueRooms.length}</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Occupied rooms total</p>
            <p className="mt-1 text-2xl font-extrabold text-slateInk">{occupiedRooms.length}</p>
          </div>
        </div>
      </article>

      {message && <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</div>}

      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-2 text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="px-3 py-2">Unit</th>
              <th className="px-3 py-2">Rent</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Tenant</th>
              <th className="px-3 py-2">Payment</th>
              <th className="px-3 py-2">Balance Due</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => {
              const isCustomRoom = !baseRooms.some((baseRoom) => String(baseRoom.id) === String(room.id))

              return (
                <tr key={room.id} className="rounded-xl bg-slate-50">
                  <td className="rounded-l-xl px-3 py-3 font-semibold text-slateInk">{room.unit}</td>
                  <td className="px-3 py-3">{formatKes(room.rent)}</td>
                  <td className="px-3 py-3">
                    <StatusPill status={room.status} />
                  </td>
                  <td className="px-3 py-3">{room.tenant}</td>
                  <td className="px-3 py-3">
                    <StatusPill status={room.paymentStatus} />
                  </td>
                  <td className="px-3 py-3">{formatKes(room.dueAmount ?? 0)}</td>
                  <td className="rounded-r-xl px-3 py-3">
                    <div className="flex flex-col gap-2">
                      {isCustomRoom && (
                        <button
                          onClick={() => navigate(`/landlord/rooms/${room.id}/edit`)}
                          className="text-xs font-semibold text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                      )}
                      {room.status === 'Occupied' && (
                        <button
                          onClick={() => handleRemoveTenant(room)}
                          className="text-xs font-semibold text-orange-600 hover:underline"
                        >
                          Remove Tenant
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RoomsPage
