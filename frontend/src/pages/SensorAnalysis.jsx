import AnomalyChart from '../components/AnomalyChart.jsx'
import SensorChart from '../components/SensorChart.jsx'
import StatCard from '../components/StatCard.jsx'
import { Button, Notice, Panel, useRequest } from '../components/ui.jsx'
import { analyzeSensors, getAnomalies } from '../services/api.js'

export default function SensorAnalysis() {
  const history = useRequest(getAnomalies, true)
  const analysis = useRequest(analyzeSensors)
  const readings = history.data?.readings
  const metrics = history.data?.metrics
  const run = async () => { if (await analysis.run()) history.run() }
  return (
    <div className="space-y-4">
      <Button disabled={analysis.loading} onClick={run}>{analysis.loading ? 'Analyzing…' : 'Analyze sensor data'}</Button>
      <Notice error={history.error || analysis.error} />
      <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {[['Anomalies', 'anomalies'], ['Actual failures', 'failures'], ['Precision', 'precision'], ['Recall', 'recall'], ['F1 score', 'f1']].map(([label, key]) =>
          <StatCard key={key} label={label} value={metrics?.[key]} />)}
      </div>
      <Panel title="Anomalies"><AnomalyChart readings={readings} /></Panel>
      <div className="grid gap-4 xl:grid-cols-3">
        {[['Air temperature (K)', 'air_temp'], ['Torque (Nm)', 'torque'], ['Rotational speed (rpm)', 'rpm']].map(([title, key]) =>
          <Panel key={key} title={title}><SensorChart readings={readings} dataKey={key} /></Panel>)}
      </div>
    </div>
  )
}
