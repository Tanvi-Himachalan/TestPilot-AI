import { AlertTriangle, BarChart3, CheckCircle2, ListChecks, MinusCircle, XCircle } from 'lucide-react'

const looks = {
  Passed: [CheckCircle2, 'bg-emerald-100 text-emerald-700'],
  Failed: [XCircle, 'bg-red-100 text-red-700'],
  ERROR: [XCircle, 'bg-red-100 text-red-700'],
  Skipped: [MinusCircle, 'bg-slate-100 text-slate-600'],
  Anomalies: [AlertTriangle, 'bg-amber-100 text-amber-700'],
  WARNING: [AlertTriangle, 'bg-amber-100 text-amber-700'],
  'Total tests': [ListChecks, 'bg-slate-900 text-white'],
}

export default function StatCard({ label, value }) {
  const [Icon, tone] = looks[label] || [BarChart3, 'bg-slate-100 text-slate-600']
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums">{value ?? '–'}</p>
      </div>
      <span className={`rounded-lg p-2.5 ${tone}`}><Icon size={20} /></span>
    </div>
  )
}
