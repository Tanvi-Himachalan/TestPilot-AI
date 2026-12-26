import { useState } from 'react'
import StatusBadge from '../components/StatusBadge.jsx'
import TestTable from '../components/TestTable.jsx'
import { Button, Empty, Notice, Panel, useRequest } from '../components/ui.jsx'
import { getHistory, getTests, runTests } from '../services/api.js'

export default function TestExecution() {
  const list = useRequest(getTests, true)
  const history = useRequest(getHistory, true)
  const exec = useRequest(runTests)
  const [selected, setSelected] = useState([])
  const cases = list.data?.test_cases || []
  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  const run = async () => { if (await exec.run(selected)) { list.run(); history.run() } }
  const titles = Object.fromEntries(cases.map((c) => [c.id, c.title]))
  return (
    <div className="space-y-4">
      <Panel title="Test cases">
        <Button disabled={!selected.length || exec.loading} onClick={run}>{exec.loading ? 'Running…' : `Run selected (${selected.length})`}</Button>
        {/* the backend accepts at most 100 IDs per run */}
        <button onClick={() => setSelected(selected.length ? [] : cases.slice(0, 100).map((c) => c.id))} className="ml-3 text-sm underline">
          {selected.length ? 'Clear selection' : 'Select up to 100'}
        </button>
        <Notice error={list.error || exec.error} />
        <div className="mt-3"><TestTable rows={cases} selected={selected} onToggle={toggle} /></div>
      </Panel>
      <Panel title="Execution history (latest 100 runs, UTC)">
        <Notice error={history.error} />
        {history.data?.history?.length ? (
          <ul className="space-y-2 text-sm">
            {history.data.history.map((h) => (
              <li key={h.id} className="flex flex-wrap items-center gap-3">
                <StatusBadge status={h.status} /><span>{titles[h.test_case_id] || `Test ${h.test_case_id}`}</span>
                <span className="text-slate-500">{h.executed_at}</span>
              </li>
            ))}
          </ul>
        ) : <Empty>No runs yet.</Empty>}
      </Panel>
    </div>
  )
}
