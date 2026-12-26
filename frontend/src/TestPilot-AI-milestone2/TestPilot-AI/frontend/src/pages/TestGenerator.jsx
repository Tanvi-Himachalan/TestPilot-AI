import { useState } from 'react'
import TestTable from '../components/TestTable.jsx'
import { Button, Notice, Panel, useRequest } from '../components/ui.jsx'
import { generateTests } from '../services/api.js'

export default function TestGenerator() {
  const [text, setText] = useState('')
  const { data, error, loading, run } = useRequest(generateTests)
  const valid = text.trim().length >= 10 && text.length <= 2000
  return (
    <div className="space-y-4">
      <Panel title="Requirement">
        <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} rows={5} aria-label="Requirement"
          placeholder="The motor must stop when temperature exceeds 90 °C." className="mb-3 w-full rounded border border-line bg-navy p-3 text-sm" />
        <Button disabled={!valid || loading} onClick={() => run(text.trim())}>{loading ? 'Generating…' : 'Generate test cases'}</Button>
        <Notice error={error} />
      </Panel>
      <Panel title="Generated test cases"><TestTable rows={data?.test_cases} /></Panel>
    </div>
  )
}
