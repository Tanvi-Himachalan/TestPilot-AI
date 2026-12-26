import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Empty } from './ui.jsx'

export default function SensorChart({ readings = [], dataKey, color = '#3b9eff' }) {
  if (!readings.length) return <Empty>No sensor readings yet.</Empty>
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={readings}>
        <CartesianGrid stroke="#223a5e" />
        <XAxis dataKey="id" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" domain={['auto', 'auto']} />
        <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid #223a5e' }} />
        <Line dataKey={dataKey} stroke={color} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
