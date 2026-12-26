import StatCard from '../components/StatCard.jsx'
import SensorChart from '../components/SensorChart.jsx'
import TestTable from '../components/TestTable.jsx'
import { Empty, Notice, Panel, useRequest } from '../components/ui.jsx'
import { getSummary } from '../services/api.js'

export default function Dashboard() {
  const { data, error } = useRequest(getSummary, true)
  const cards = [['Total tests', 'total'], ['Passed', 'passed'], ['Failed', 'failed'], ['Skipped', 'skipped'], ['Anomalies', 'anomalies']]
  return (
    <div className="space-y-4">
      <Notice error={error} />
      <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {cards.map(([label, key]) => <StatCard key={key} label={label} value={data?.[key]} />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Sensor torque"><SensorChart readings={data?.readings} dataKey="torque" /></Panel>
        <Panel title="AI insights">{data?.insights ? <p className="text-sm">{data.insights}</p> : <Empty>No insights yet.</Empty>}</Panel>
      </div>
      <Panel title="Recent failures"><TestTable rows={data?.failures} /></Panel>
    </div>
  )
}
