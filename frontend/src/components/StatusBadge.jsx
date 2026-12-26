const tones = { PASS: 'bg-emerald-100 text-emerald-800', FAIL: 'bg-red-100 text-red-800', SKIP: 'bg-amber-100 text-amber-800' }
export default function StatusBadge({ status }) {
  return <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${tones[status] || 'bg-slate-100 text-slate-600'}`}>{status}</span>
}
