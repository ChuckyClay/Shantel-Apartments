import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { paymentHistory, paymentTracker, rooms, tenantProfile, notices } from '../data/mockData'
import { formatKes } from '../utils/formatters'

const TENANT_STORAGE_KEY = 'rms:tenants'
const MESSAGES_STORAGE_KEY = 'rms:messages'

function loadTenants() {
  try {
    const raw = window.localStorage.getItem(TENANT_STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function loadMessages() {
  try {
    const raw = window.localStorage.getItem(MESSAGES_STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveMessages(messages) {
  window.localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages))
}

function saveTenants(tenants) {
  window.localStorage.setItem(TENANT_STORAGE_KEY, JSON.stringify(tenants))
}

function TenantPortalPage() {
  const { user } = useAuth()
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [tenantRecords, setTenantRecords] = useState(() => loadTenants())
  const [messages, setMessages] = useState(() => loadMessages())
  const tenant = useMemo(() => {
    const savedTenant = tenantRecords.find((entry) => entry.email === user?.email || entry.loginEmail === user?.email)
    const roomAssigned = savedTenant?.room
    const roomRecord = paymentTracker.find((entry) => entry.unit === roomAssigned || entry.tenant === savedTenant?.name)
    const room = rooms.find((entry) => entry.unit === roomAssigned || entry.unit === roomRecord?.unit)

    if (savedTenant) {
      return {
        name: savedTenant.name,
        phone: savedTenant.phone,
        room: roomAssigned ?? 'Unassigned',
        monthlyRent: roomRecord?.rent ?? room?.rent ?? tenantProfile.monthlyRent,
        balance: roomRecord?.balance ?? room?.dueAmount ?? tenantProfile.balance,
        lease: tenantProfile.lease,
        loginEmail: savedTenant.loginEmail ?? savedTenant.email,
        defaultPassword: savedTenant.defaultPassword,
        password: savedTenant.password ?? savedTenant.defaultPassword,
        mustChangePassword: Boolean(savedTenant.mustChangePassword),
        nextOfKinName: savedTenant.nextOfKinName,
        nextOfKinPhone: savedTenant.nextOfKinPhone,
      }
    }

    return tenantProfile
  }, [tenantRecords, user?.email])

  const tenantKey = user?.email ?? tenant.name
  const tenantMessages = messages.filter((message) => message.tenantId === tenantKey)

  const unreadCount = messages.filter((message) => message.tenantId === tenantKey && message.from === 'landlord' && !message.read).length

  const currentPayment = paymentTracker.find((entry) => entry.tenant === tenant.name)
  const currentRoom = rooms.find((entry) => entry.unit === tenant.room || entry.tenant === tenant.name)
  const roomStatus = currentRoom?.status ?? 'Unknown'
  const paymentStatus = currentPayment?.status ?? (tenant.balance > 0 ? 'Due' : 'Paid')
  const dueDays = currentPayment?.dueDays ?? 0

  const handleChangePassword = () => {
    if (!tenant.loginEmail) {
      setNotice('No tenant account found to update.')
      return
    }

    const currentPassword = passwordForm.currentPassword.trim()
    const newPassword = passwordForm.newPassword.trim()
    const confirmPassword = passwordForm.confirmPassword.trim()

    if (!currentPassword || !newPassword || !confirmPassword) {
      setNotice('Fill in the current password and the new password fields.')
      return
    }

    if (newPassword !== confirmPassword) {
      setNotice('New password and confirmation do not match.')
      return
    }

    const tenantRecord = tenantRecords.find((entry) => entry.loginEmail === tenant.loginEmail)
    if (!tenantRecord) {
      setNotice('Tenant account could not be located.')
      return
    }

    const passwordMatches = tenantRecord.password === currentPassword || (tenantRecord.mustChangePassword && tenantRecord.defaultPassword === currentPassword)
    if (!passwordMatches) {
      setNotice('Current password is incorrect.')
      return
    }

    const updatedTenants = tenantRecords.map((entry) =>
      entry.loginEmail === tenant.loginEmail
        ? {
            ...entry,
            password: newPassword,
            mustChangePassword: false,
          }
        : entry
    )

    saveTenants(updatedTenants)
    setTenantRecords(updatedTenants)
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setNotice('Password updated successfully.')
  }

  const handleSendMessage = () => {
    const text = draft.trim()
    if (!text) {
      setNotice('Write a message before sending.')
      return
    }

    const nextMessages = [
      {
        id: Date.now().toString(),
        tenantId: tenantKey,
        from: 'tenant',
        body: text,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...messages,
    ]

    saveMessages(nextMessages)
    setMessages(nextMessages)
    setDraft('')
    setNotice('Message sent to landlord.')
  }

  return (
    <section className="space-y-5">
      <header className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-clay">Tenant dashboard</p>
            <h2 className="display-font mt-2 text-3xl text-slateInk">Welcome, {user?.name ?? tenant.name}</h2>
            <p className="mt-1 text-sm text-slate-500">Track your room, balance, notices, and conversations with the landlord.</p>
          </div>
          <div className="rounded-2xl bg-slateInk px-4 py-3 text-white">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-300">Unread messages</p>
            <p className="mt-1 text-3xl font-extrabold text-sunrise">{unreadCount}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-slate-700 md:grid-cols-2">
          <p><span className="font-semibold">Phone:</span> {tenant.phone}</p>
          <p><span className="font-semibold">Room:</span> {tenant.room}</p>
          <p><span className="font-semibold">Monthly Rent:</span> {formatKes(tenant.monthlyRent)}</p>
          <p><span className="font-semibold">Current Balance:</span> {formatKes(tenant.balance)}</p>
          <p><span className="font-semibold">Room Status:</span> {roomStatus}</p>
          <p><span className="font-semibold">Payment Status:</span> {paymentStatus}{paymentStatus === 'Due' ? ` (${dueDays} days overdue)` : ''}</p>
          <p className="md:col-span-2"><span className="font-semibold">Lease Period:</span> {tenant.lease}</p>
          <p><span className="font-semibold">Next of kin:</span> {tenant.nextOfKinName || 'Not provided'}</p>
          <p><span className="font-semibold">Emergency phone:</span> {tenant.nextOfKinPhone || 'Not provided'}</p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl bg-emerald-50 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Balance</p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700">{formatKes(tenant.balance)}</p>
          <p className="mt-1 text-sm text-emerald-800">{paymentStatus === 'Due' ? 'Payment pending' : 'All dues cleared'}</p>
        </article>

        <article className="rounded-2xl bg-amber-50 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Overdue days</p>
          <p className="mt-2 text-3xl font-extrabold text-amber-700">{paymentStatus === 'Due' ? dueDays : 0}</p>
          <p className="mt-1 text-sm text-amber-800">{paymentStatus === 'Due' ? 'Keep an eye on the due date' : 'No overdue amount'}</p>
        </article>

        <article className="rounded-2xl bg-slate-50 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Open notices</p>
          <p className="mt-2 text-3xl font-extrabold text-slateInk">{notices.length}</p>
          <p className="mt-1 text-sm text-slate-600">Recent updates from the landlord</p>
        </article>
      </div>

      {tenant.mustChangePassword ? (
        <article className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Set your own password</h3>
          <p className="mt-1 text-sm text-slate-600">Use the default password once, then create a private password for future logins.</p>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Current Password
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(event) => setPasswordForm({ ...passwordForm, currentPassword: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="Default password"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              New Password
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(event) => setPasswordForm({ ...passwordForm, newPassword: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="Create a new password"
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Confirm Password
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(event) => setPasswordForm({ ...passwordForm, confirmPassword: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="Repeat the new password"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleChangePassword}
            className="mt-4 rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white"
          >
            Save New Password
          </button>
        </article>
      ) : null}

      <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slateInk">Message landlord</h3>
            <p className="mt-1 text-sm text-slate-500">Send a note about rent, maintenance, or relocation.</p>
          </div>
          <Link to="/landlord/tenants" className="text-sm font-semibold text-blue-600 hover:underline">
            View landlord inbox
          </Link>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <textarea
              rows="5"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-3"
              placeholder="Write your message here..."
            />
            <button
              type="button"
              onClick={handleSendMessage}
              className="mt-3 rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white"
            >
              Send Message
            </button>
            {notice ? <p className="mt-2 text-sm text-slate-500">{notice}</p> : null}
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="text-sm font-bold text-slateInk">Latest conversation</h4>
            <div className="mt-3 space-y-3 max-h-64 overflow-auto pr-1">
              {tenantMessages.length === 0 ? (
                <p className="text-sm text-slate-500">No messages yet.</p>
              ) : (
                tenantMessages.slice(0, 5).map((message) => (
                  <div key={message.id} className={`rounded-lg p-3 text-sm ${message.from === 'tenant' ? 'bg-emerald-50' : 'bg-white'}`}>
                    <p className="font-semibold text-slateInk">{message.from === 'tenant' ? 'You' : 'Landlord'}</p>
                    <p className="mt-1 text-slate-600">{message.body}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </article>

      <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
        <h3 className="text-lg font-bold text-slateInk">Payment History</h3>
        <p className="mt-1 text-sm text-slate-500">Recent payments recorded for your tenant profile.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Date</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Method</th>
                <th className="py-2">Reference</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment) => (
                <tr key={payment.id} className="border-b border-slate-100">
                  <td className="py-3">{payment.date}</td>
                  <td className="py-3">{formatKes(payment.amount)}</td>
                  <td className="py-3">{payment.method}</td>
                  <td className="py-3">{payment.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  )
}

export default TenantPortalPage
