import AnomalyChart from '../components/AnomalyChart.jsx'
import SensorChart from '../components/SensorChart.jsx'
import { Button, Notice, Panel, useRequest } from '../components/ui.jsx'
import { analyzeSensors, getAnomalies } from '../services/api.js'

export default function SensorAnalysis() {
  const history = useRequest(getAnomalies, true)
  const analysis = useRequest(analyzeSensors)
  const readings = history.data?.readings
  const run = async () => { if (await analysis.run()) history.run() }
  return (
    <div className="space-y-4">
      <Button disabled={analysis.loading} onClick={run}>{analysis.loading ? 'Analyzing…' : 'Analyze sensor data'}</Button>
      <Notice error={history.error || analysis.error} />
      <Panel title="Anomalies"><AnomalyChart readings={readings} /></Panel>
      <div className="grid gap-4 xl:grid-cols-3">
        {[['Air temperature (K)', 'air_temp'], ['Torque (Nm)', 'torque'], ['Rotational speed (rpm)', 'rpm']].map(([title, key]) =>
          <Panel key={key} title={title}><SensorChart readings={readings} dataKey={key} /></Panel>)}
      </div>
    </div>
  )
}
