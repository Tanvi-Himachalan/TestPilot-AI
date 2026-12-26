import { useState } from 'react'
import TestTable from '../components/TestTable.jsx'
import { Button, Notice, Panel, useRequest } from '../components/ui.jsx'
import { getTests, runTests } from '../services/api.js'

export default function TestExecution() {
  const list = useRequest(getTests, true)
  const exec = useRequest(runTests)
  const [selected, setSelected] = useState([])
  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  const run = async () => { if (await exec.run(selected)) list.run() }
  return (
    <Panel title="Test cases">
      <Button disabled={!selected.length || exec.loading} onClick={run}>{exec.loading ? 'Running…' : 'Run selected tests'}</Button>
      <Notice error={list.error || exec.error} />
      <div className="mt-3"><TestTable rows={list.data?.test_cases} selected={selected} onToggle={toggle} /></div>
    </Panel>
  )
}
