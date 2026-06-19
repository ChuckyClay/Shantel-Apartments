import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

const TENANT_KEY = 'rms:tenants'
const MESSAGES_KEY = 'rms:messages'

function loadTenants() {
  try {
    const raw = window.localStorage.getItem(TENANT_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function loadMessages() {
  try {
    const raw = window.localStorage.getItem(MESSAGES_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveMessage(msg) {
  const all = loadMessages()
  const next = [msg, ...all]
  window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(next))
}

function saveAllMessages(messages) {
  window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
}

function TenantMessagesPage() {
  const { id } = useParams()
  const [text, setText] = useState('')

  const state = useMemo(() => {
    const tenants = loadTenants()
    const t = tenants.find((x) => x.id === id)
    const all = loadMessages()
    const tenantMessages = all.filter((m) => m.tenantId === id)

    // Mark tenant-sent messages as read when landlord opens conversation
    const updated = all.map((m) => {
      if (m.tenantId === id && m.from === 'tenant' && !m.read) {
        return { ...m, read: true }
      }
      return m
    })
    saveAllMessages(updated)

    return { tenant: t, messages: tenantMessages }
  }, [id])

  const handleSend = () => {
    if (!text.trim()) return
    const msg = {
      id: Date.now().toString(),
      tenantId: id,
      from: 'landlord',
      body: text.trim(),
      createdAt: new Date().toISOString(),
    }
    saveMessage(msg)
    setText('')
  }

  if (!state.tenant) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-card">
        <p className="text-sm text-slate-600">Tenant not found.</p>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Messages</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">{state.tenant.name}</h2>
        <p className="mt-1 text-sm text-slate-500">View messages from this tenant and reply directly.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.6fr]">
        <div className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Conversation</h3>
          <div className="mt-4 space-y-3 max-h-[48vh] overflow-auto">
            {state.messages.length === 0 ? (
              <div className="text-sm text-slate-500">No messages yet.</div>
            ) : (
              state.messages.map((m) => (
                <div key={m.id} className={`rounded-lg p-3 ${m.from === 'landlord' ? 'bg-slate-50 text-right' : 'bg-emerald-50 text-left'}`}>
                  <div className="text-xs text-slate-500">{new Date(m.createdAt).toLocaleString()}</div>
                  <div className="mt-1 text-sm">{m.body}</div>
                  <div className="mt-2 text-xs text-slate-400">{m.from}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <aside className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Reply</h3>
          <div className="mt-3">
            <textarea rows="6" value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
            <button onClick={handleSend} className="mt-3 rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white">Send Reply</button>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default TenantMessagesPage
