import { ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from 'recharts'
import { Empty } from './ui.jsx'

export default function AnomalyChart({ readings = [] }) {
  if (!readings.length) return <Empty>Run an analysis to see anomalies.</Empty>
  return (
    <>
      <p className="mb-2 text-sm text-slate-500">Torque against rotational speed. Red points are anomalies.</p>
      <ResponsiveContainer width="100%" height={260}>
        <ScatterChart>
          <XAxis type="number" dataKey="rpm" name="Speed (rpm)" stroke="#94a3b8" domain={['auto', 'auto']} />
          <YAxis type="number" dataKey="torque" name="Torque (Nm)" stroke="#94a3b8" />
          <Tooltip />
          <Scatter data={readings.filter((r) => !r.is_anomaly)} fill="#94a3b8" />
          <Scatter data={readings.filter((r) => r.is_anomaly)} fill="#c8000f" />
        </ScatterChart>
      </ResponsiveContainer>
    </>
  )
}
