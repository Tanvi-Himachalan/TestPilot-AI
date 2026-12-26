import StatusBadge from './StatusBadge.jsx'
import { Empty } from './ui.jsx'

export default function TestTable({ rows = [], selected, onToggle }) {
  if (!rows.length) return <Empty>No test cases yet. Generate some first.</Empty>
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-navy text-xs uppercase text-slate-500">
          <tr>{[onToggle && 'Run', 'Title', 'Type', 'Input', 'Expected', 'Actual', 'Status'].filter(Boolean).map((h) => <th key={h} className="px-3 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id} className="border-t border-line hover:bg-red-50">
              {onToggle && <td className="px-3 py-3"><input type="checkbox" aria-label={`Select ${t.title}`} checked={selected.includes(t.id)} onChange={() => onToggle(t.id)} /></td>}
              <td className="px-3 py-3">{t.title}</td>
              <td className="px-3 py-3">{t.type}</td>
              <td className="px-3 py-3">{t.input ? `${t.input.signal} = ${t.input.value}` : '–'}</td>
              <td className="px-3 py-3">{String(t.expected ?? '–')}</td>
              <td className="px-3 py-3">{String(t.actual ?? '–')}</td>
              <td className="px-3 py-3"><StatusBadge status={t.status || 'NOT RUN'} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
