import { Link } from 'react-router-dom'

function DemoHome() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 md:px-6">
      <section className="w-full rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-card md:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Rental management demo</p>
        <h1 className="display-font mt-3 text-4xl leading-tight text-slateInk md:text-6xl">
          Show the client real landlord and tenant flows before backend build.
        </h1>
        <p className="mt-5 max-w-3xl text-base text-slate-600 md:text-lg">
          This frontend is intentionally mock-data driven for fast approvals and deposit discussions. Use the two quick entry points below to present each user experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/landlord/dashboard"
            className="rounded-xl bg-slateInk px-5 py-3 text-sm font-bold text-white transition hover:translate-y-[-1px]"
          >
            Open Landlord Demo
          </Link>
          <Link
            to="/tenant/portal"
            className="rounded-xl bg-sunrise px-5 py-3 text-sm font-bold text-slateInk transition hover:translate-y-[-1px]"
          >
            Open Tenant Demo
          </Link>
        </div>
      </section>
    </div>
  )
}

export default DemoHome
