import { useState } from 'react'
import StatusPill from '../components/StatusPill'
import { paymentTracker } from '../data/mockData'
import { formatKes } from '../utils/formatters'

function PaymentsPage() {
  const [reminderTarget, setReminderTarget] = useState('')

  const paidTenants = paymentTracker.filter((payment) => payment.status === 'Paid')
  const dueTenants = paymentTracker.filter((payment) => payment.status === 'Due')

  const handleReminder = (tenantName) => {
    setReminderTarget(tenantName)
    window.setTimeout(() => setReminderTarget(''), 2000)
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Payments</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">Occupied Rooms Payment Status</h2>
        <p className="mt-1 text-sm text-slate-500">See which occupied rooms are fully paid and which tenants still owe rent.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-5 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Paid tenants</p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">{paidTenants.length}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Due tenants</p>
          <p className="mt-2 text-3xl font-extrabold text-amber-600">{dueTenants.length}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Collected</p>
          <p className="mt-2 text-3xl font-extrabold text-slateInk">{formatKes(paymentTracker.reduce((sum, item) => sum + item.paid, 0))}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Outstanding</p>
          <p className="mt-2 text-3xl font-extrabold text-slateInk">{formatKes(paymentTracker.reduce((sum, item) => sum + item.balance, 0))}</p>
        </div>
      </div>

      <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slateInk">Reminder Center</h3>
            <p className="mt-1 text-sm text-slate-500">Send a payment reminder to tenants who still have a balance due.</p>
          </div>
          <button
            type="button"
            onClick={() => handleReminder('All due tenants')}
            className="rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-600"
          >
            Send Reminder to All Due Tenants
          </button>
        </div>

        {reminderTarget ? (
          <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
            Reminder sent to {reminderTarget}.
          </div>
        ) : null}

        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {dueTenants.map((tenant) => (
            <div key={tenant.id} className="rounded-xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-slateInk">{tenant.tenant}</p>
                <StatusPill status={tenant.status} />
              </div>
              <p className="mt-2 text-sm text-slate-600">Unit: {tenant.unit}</p>
              <p className="mt-1 text-sm text-slate-600">Balance due: {formatKes(tenant.balance)}</p>
              <p className="mt-1 text-sm font-semibold text-amber-700">Overdue by: {tenant.dueDays} days</p>
              <button
                type="button"
                onClick={() => handleReminder(tenant.tenant)}
                className="mt-3 rounded-lg bg-slateInk px-3 py-2 text-xs font-bold text-white"
              >
                Send Reminder
              </button>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <h3 className="text-lg font-bold text-slateInk">All occupied rooms</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-2 text-left text-sm">
            <thead>
              <tr className="text-slate-500">
                <th className="px-3 py-2">Unit</th>
                <th className="px-3 py-2">Tenant</th>
                <th className="px-3 py-2">Rent</th>
                <th className="px-3 py-2">Paid</th>
                <th className="px-3 py-2">Balance</th>
                <th className="px-3 py-2">Days Due</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentTracker.map((payment) => (
                <tr key={payment.id} className="rounded-xl bg-slate-50">
                  <td className="rounded-l-xl px-3 py-3 font-semibold text-slateInk">{payment.unit}</td>
                  <td className="px-3 py-3">{payment.tenant}</td>
                  <td className="px-3 py-3">{formatKes(payment.rent)}</td>
                  <td className="px-3 py-3 text-emerald-700">{formatKes(payment.paid)}</td>
                  <td className="px-3 py-3 text-amber-700">{formatKes(payment.balance)}</td>
                  <td className="px-3 py-3">{payment.status === 'Due' ? `${payment.dueDays} days` : '-'}</td>
                  <td className="rounded-r-xl px-3 py-3">
                    <StatusPill status={payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  )
}

export default PaymentsPage
