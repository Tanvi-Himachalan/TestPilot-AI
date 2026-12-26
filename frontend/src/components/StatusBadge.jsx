const tones = { PASS: 'text-emerald-300', FAIL: 'text-red-300', SKIP: 'text-amber-300' }
export default function StatusBadge({ status }) {
  return <span className={`rounded border border-current px-2 py-0.5 text-xs ${tones[status] || 'text-slate-300'}`}>{status}</span>
}
