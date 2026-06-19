import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import { paymentTracker, rooms, tenants } from '../data/mockData'
import { formatKes } from '../utils/formatters'

const MESSAGES_KEY = 'rms:messages'

function loadMessages() {
  try {
    const raw = window.localStorage.getItem(MESSAGES_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function LandlordDashboard() {
  const [stats] = useState({
    totalUnits: 40,
    occupied: 35,
    vacant: 5,
    reserved: 0,
    expectedRent: 280000,
    collectedRent: 250000,
    outstandingRent: 30000,
  })
  const [messages] = useState(() => loadMessages())

  const occupancyRate = Math.round((stats.occupied / stats.totalUnits) * 100)
  const collectionRate = Math.round((stats.collectedRent / stats.expectedRent) * 100)
  const dueTenants = paymentTracker.filter((payment) => payment.status === 'Due')
  const occupiedRooms = rooms.filter((room) => room.status === 'Occupied')
  const vacantRooms = rooms.filter((room) => room.status === 'Vacant')
  const reservedRooms = rooms.filter((room) => room.status === 'Reserved')
  const tenantsWithMessages = tenants
    .map((tenant) => ({
      ...tenant,
      unreadCount: messages.filter((message) => message.tenantId === String(tenant.id) && message.from === 'tenant' && !message.read).length,
    }))
    .filter((tenant) => tenant.unreadCount > 0)

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Overview</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-500">View property performance, manage units, tenants, and payments.</p>
      </header>

      <article className="rounded-2xl bg-slateInk p-6 text-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sunrise">Priority alerts</p>
            <h3 className="display-font mt-2 text-3xl">Focus on what needs attention now</h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-200">Open tenant messages, payment dues, and occupancy counts in one place.</p>
          </div>

          <div className="rounded-2xl bg-white/10 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-300">Unread tenant messages</p>
            <p className="mt-1 text-4xl font-extrabold text-sunrise">{tenantsWithMessages.length}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
          <Link to="/landlord/rooms/new" className="rounded-xl bg-sunrise px-4 py-3 text-slateInk transition hover:opacity-90">
            Add Rooms
          </Link>
          <Link to="/landlord/tenants" className="rounded-xl bg-white px-4 py-3 text-slateInk transition hover:opacity-90">
            Open only tenants with messages
          </Link>
          <Link to="/landlord/payments" className="rounded-xl border border-white/20 px-4 py-3 text-white transition hover:bg-white/10">
            Review payment dues
          </Link>
          <Link to="/landlord/notices" className="rounded-xl border border-white/20 px-4 py-3 text-white transition hover:bg-white/10">
            Send notice
          </Link>
        </div>
      </article>

      {/* Key metrics grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Units" value={stats.totalUnits} tone="bg-white" />
        <StatCard title="Occupied" value={stats.occupied} tone="bg-rose-50" />
        <StatCard title="Vacant" value={stats.vacant} tone="bg-emerald-50" />
        <StatCard title="Reserved" value={stats.reserved} tone="bg-amber-50" />
        <StatCard title="Occupancy Rate" value={`${occupancyRate}%`} tone="bg-slate-50" />
        <StatCard title="Expected Rent (KES)" value={formatKes(stats.expectedRent)} tone="bg-orange-50" />
        <StatCard title="Collected (KES)" value={formatKes(stats.collectedRent)} tone="bg-cyan-50" />
        <StatCard title="Outstanding (KES)" value={formatKes(stats.outstandingRent)} tone="bg-amber-50" />
        <StatCard title="Collection Rate" value={`${collectionRate}%`} tone="bg-indigo-50" />
      </div>

      {/* Quick actions */}
      <article className="rounded-2xl bg-white p-6 shadow-card">
        <h3 className="text-lg font-bold text-slateInk">Quick actions</h3>
        <p className="mt-1 text-sm text-slate-500">Common workflows to manage your property.</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          <Link
            to="/landlord/rooms"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            View All Rooms
          </Link>
          <Link
            to="/landlord/tenants/new"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            Register Tenant
          </Link>
          <Link
            to="/landlord/assign-room"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            Assign Room
          </Link>
          <Link
            to="/landlord/payments"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            Payment Status
          </Link>
          <Link
            to="/landlord/notices"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            Send Notice
          </Link>
          <button
            type="button"
            className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slateInk transition hover:bg-slate-50"
          >
            Record Payment
          </button>
        </div>
      </article>

      {/* Financial summary */}
      <article className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold text-slateInk">Expected vs. Collected</h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Expected this month:</span>
              <span className="font-bold text-slateInk">{formatKes(stats.expectedRent)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Collected:</span>
              <span className="font-bold text-emerald-600">{formatKes(stats.collectedRent)}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${collectionRate}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">{collectionRate}% collected</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold text-slateInk">Room occupancy</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-rose-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">Occupied</p>
              <p className="mt-1 text-3xl font-extrabold text-rose-700">{occupiedRooms.length}</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Vacant</p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-700">{vacantRooms.length}</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Reserved</p>
              <p className="mt-1 text-3xl font-extrabold text-amber-700">{reservedRooms.length}</p>
            </div>
          </div>
        </div>
      </article>

      <article className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold text-slateInk">Due tenants</h3>
          <p className="mt-1 text-sm text-slate-500">Tenants with outstanding balances and overdue days.</p>
          <div className="mt-4 space-y-3">
            {dueTenants.map((tenant) => (
              <div key={tenant.id} className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slateInk">{tenant.tenant}</p>
                    <p className="text-sm text-slate-600">Unit: {tenant.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-amber-700">{tenant.dueDays} days overdue</p>
                    <p className="text-sm text-slate-600">{formatKes(tenant.balance)} due</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold text-slateInk">Messages requiring attention</h3>
          <p className="mt-1 text-sm text-slate-500">Open only tenants who have sent messages.</p>
          <div className="mt-4 space-y-3">
            {tenantsWithMessages.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">No unread tenant messages at the moment.</div>
            ) : (
              tenantsWithMessages.map((tenant) => (
                <Link
                  key={tenant.id}
                  to={`/landlord/tenants/${tenant.id}/messages`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:bg-slate-50"
                >
                  <div>
                    <p className="font-semibold text-slateInk">{tenant.name}</p>
                    <p className="text-sm text-slate-500">{tenant.unreadCount} unread message(s)</p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-sm font-bold text-white">
                    !
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>
      </article>
    </section>
  )
}

export default LandlordDashboard
