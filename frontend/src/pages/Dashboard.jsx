import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import StatCard from '../components/StatCard.jsx'
import SensorChart from '../components/SensorChart.jsx'
import TestTable from '../components/TestTable.jsx'
import { Button, Empty, Notice, Panel, useRequest } from '../components/ui.jsx'
import { getInsights, getSummary } from '../services/api.js'

export default function Dashboard() {
  const { data, error } = useRequest(getSummary, true)
  const ai = useRequest(getInsights)
  const cards = [['Total tests', 'total'], ['Passed', 'passed'], ['Failed', 'failed'], ['Skipped', 'skipped'], ['Anomalies', 'anomalies']]
  return (
    <div className="space-y-4">
      <Notice error={error} />
      <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {cards.map(([label, key]) => <StatCard key={key} label={label} value={data?.[key]} />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Execution history">
          {data?.history?.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.history}>
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis allowDecimals={false} stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid #223a5e' }} />
                <Bar dataKey="passed" stackId="runs" fill="#34d399" />
                <Bar dataKey="failed" stackId="runs" fill="#f87171" />
                <Bar dataKey="skipped" stackId="runs" fill="#fbbf24" />
              </BarChart>
            </ResponsiveContainer>
          ) : <Empty>Run some tests to build history.</Empty>}
        </Panel>
        <Panel title="Sensor torque (first 200 analyzed rows)"><SensorChart readings={data?.readings} dataKey="torque" /></Panel>
      </div>
      <Panel title="AI insights">
        <Button disabled={!data?.total || ai.loading} onClick={() => ai.run()}>{ai.loading ? 'Summarizing…' : 'Summarize results'}</Button>
        <Notice error={ai.error} />
        {ai.data && <p className="mt-3 whitespace-pre-line text-sm">{ai.data.insights}</p>}
      </Panel>
      <Panel title="Recent failures">
        {data?.failures?.length ? <TestTable rows={data.failures} /> : <Empty>No failing tests.</Empty>}
      </Panel>
    </div>
  )
}
