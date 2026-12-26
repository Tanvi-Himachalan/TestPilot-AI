import { useState } from 'react'
import { Button, Empty, Notice, Panel, useRequest } from '../components/ui.jsx'
import StatCard from '../components/StatCard.jsx'
import { analyzeLog } from '../services/api.js'

export default function LogAnalyzer() {
  const [file, setFile] = useState(null)
  const [problem, setProblem] = useState('')
  const { data, error, loading, run } = useRequest(analyzeLog)
  const pick = (e) => {
    const f = e.target.files[0]
    const ok = f && /\.(txt|log)$/i.test(f.name) && f.size <= 5 * 1024 * 1024
    setFile(ok ? f : null)
    setProblem(f && !ok ? 'Choose a .txt or .log file up to 5 MB.' : '')
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    Object.assign(document.createElement('a'), { href: url, download: 'log-report.json' }).click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="space-y-4">
      <Panel title="Log file">
        <input type="file" accept=".txt,.log" onChange={pick} aria-label="Log file" className="mb-3 block text-sm" />
        <Button disabled={!file || loading} onClick={() => run(file)}>{loading ? 'Analyzing…' : 'Analyze log'}</Button>
        {data && <button onClick={download} className="ml-3 text-sm underline">Download report</button>}
        <Notice error={problem || error} />
      </Panel>
      <div className="grid gap-4 sm:grid-cols-3">
        {['INFO', 'WARNING', 'ERROR'].map((l) => <StatCard key={l} label={l} value={data?.counts?.[l]} />)}
      </div>
      <Panel title="Repeated errors">
        {data?.repeated?.length ? <ul className="text-sm">{data.repeated.map((r) => <li key={r.message}>{r.count} × {r.message}</li>)}</ul> : <Empty>Nothing to show yet.</Empty>}
      </Panel>
      <Panel title="Possible causes and debugging steps">
        {data?.analysis ? <><p className="text-sm">{data.analysis}</p><ol className="mt-2 list-decimal pl-5 text-sm">{data.steps?.map((s) => <li key={s}>{s}</li>)}</ol></> : <Empty>Analyze a log to see suggestions.</Empty>}
      </Panel>
    </div>
  )
}
