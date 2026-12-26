export default function StatCard({ label, value }) {
  return (
    <div className="bg-panel border border-line rounded p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-3xl font-semibold tabular-nums">{value ?? '–'}</p>
    </div>
  )
}
