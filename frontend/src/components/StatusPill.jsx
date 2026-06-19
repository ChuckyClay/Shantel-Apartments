const toneByStatus = {
  Occupied: 'bg-red-100 text-red-700',
  Vacant: 'bg-emerald-100 text-emerald-700',
  Reserved: 'bg-amber-100 text-amber-800',
  Paid: 'bg-emerald-100 text-emerald-700',
  Due: 'bg-amber-100 text-amber-800',
}

function StatusPill({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${toneByStatus[status] || 'bg-slate-100 text-slate-700'}`}>
      {status}
    </span>
  )
}

export default StatusPill
