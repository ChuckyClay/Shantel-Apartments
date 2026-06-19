import { useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'rms:tenants'

function loadTenants() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function loadMessages() {
  try {
    const raw = window.localStorage.getItem('rms:messages')
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function TenantsListPage() {
  const [tenants] = useState(() => loadTenants())
  const [onlyWithMessages, setOnlyWithMessages] = useState(false)
  const [messages] = useState(() => loadMessages())

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Tenants</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">Registered tenants</h2>
        <p className="mt-1 text-sm text-slate-500">All tenants registered by the landlord. Click a tenant to view messages or manage their account.</p>
      </header>

      <div className="flex items-center justify-between">
        <div />
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={onlyWithMessages} onChange={(e) => setOnlyWithMessages(e.target.checked)} />
          Show only tenants with messages
        </label>
      </div>

      <div className="grid gap-3">
        {tenants.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">No tenants registered yet.</div>
        ) : (
          tenants
            .filter((t) => {
              if (!onlyWithMessages) return true
              return messages.some((m) => m.tenantId === t.id)
            })
            .map((t) => {
              const unread = messages.filter((m) => m.tenantId === t.id && m.from === 'tenant' && !m.read).length
              return (
                <div key={t.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slateInk">{t.name}</p>
                      <p className="text-sm text-slate-500">Phone: {t.phone} • ID: {t.nationalId}</p>
                      <p className="text-sm text-slate-500">Next of kin: {t.nextOfKinName || 'Not provided'} • {t.nextOfKinPhone || 'No phone'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link to={`/landlord/tenants/${t.id}/messages`} className="rounded-lg bg-slateInk px-3 py-2 text-xs font-bold text-white">
                        View Messages
                        {unread > 0 ? (
                          <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">{unread}</span>
                        ) : null}
                      </Link>
                      <Link
                        to={`/landlord/tenants/${t.id}/messages`}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Manage
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })
        )}
      </div>
    </section>
  )
}

export default TenantsListPage
