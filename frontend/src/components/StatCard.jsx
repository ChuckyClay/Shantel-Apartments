function StatCard({ title, value, tone = 'bg-white' }) {
  return (
    <article className={`rounded-2xl p-5 shadow-card ${tone}`}>
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-extrabold text-slateInk">{value}</p>
    </article>
  )
}

export default StatCard
