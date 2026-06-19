import { notices } from '../data/mockData'

function NoticesPage() {
  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-clay">Notices</p>
        <h2 className="display-font mt-2 text-3xl text-slateInk md:text-4xl">Send notices to tenants</h2>
        <p className="mt-1 text-sm text-slate-500">Share rent reminders, maintenance updates, or general announcements.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Create notice</h3>
          <form className="mt-4 grid gap-4">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Title
              <input className="w-full rounded-xl border border-slate-200 px-3 py-2" placeholder="e.g. Rent reminder" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Audience
              <select className="w-full rounded-xl border border-slate-200 px-3 py-2">
                <option>All tenants</option>
                <option>Tenants with balance</option>
                <option>Specific block</option>
              </select>
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Message
              <textarea
                rows="5"
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
                placeholder="Write the message here..."
              />
            </label>
            <button type="button" className="rounded-xl bg-slateInk px-4 py-3 text-sm font-bold text-white">
              Send Notice
            </button>
          </form>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-card md:p-6">
          <h3 className="text-lg font-bold text-slateInk">Recent notices</h3>
          <div className="mt-4 space-y-3">
            {notices.map((notice) => (
              <div key={notice.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slateInk">{notice.title}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{notice.status}</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">Audience: {notice.audience}</p>
                <p className="mt-1 text-sm text-slate-500">Date: {notice.date}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default NoticesPage
