import StatusBadge from './StatusBadge.jsx'
import { Empty } from './ui.jsx'

export default function TestTable({ rows = [], selected, onToggle }) {
  if (!rows.length) return <Empty>No test cases yet. Generate some first.</Empty>
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-slate-400">
          <tr>{[onToggle && 'Run', 'Title', 'Type', 'Input', 'Expected', 'Actual', 'Status'].filter(Boolean).map((h) => <th key={h} className="p-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id} className="border-t border-line">
              {onToggle && <td className="p-2"><input type="checkbox" aria-label={`Select ${t.title}`} checked={selected.includes(t.id)} onChange={() => onToggle(t.id)} /></td>}
              <td className="p-2">{t.title}</td>
              <td className="p-2">{t.type}</td>
              <td className="p-2">{t.input ? `${t.input.signal} = ${t.input.value}` : '–'}</td>
              <td className="p-2">{String(t.expected ?? '–')}</td>
              <td className="p-2">{String(t.actual ?? '–')}</td>
              <td className="p-2"><StatusBadge status={t.status || 'NOT RUN'} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
