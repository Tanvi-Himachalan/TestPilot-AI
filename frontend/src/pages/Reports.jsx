import { Button, Notice, Panel, useRequest } from '../components/ui.jsx'
import { getSummary } from '../services/api.js'

export default function Reports() {
  const { data, error, loading, run } = useRequest(getSummary, true)
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    Object.assign(document.createElement('a'), { href: url, download: 'testpilot-report.json' }).click()
    URL.revokeObjectURL(url)
  }
  return (
    <Panel title="Testing summary report">
      <Button disabled={!data || loading} onClick={download}>Download report (JSON)</Button>
      <button onClick={run} className="ml-3 text-sm underline">Refresh</button>
      <Notice error={error} />
    </Panel>
  )
}
