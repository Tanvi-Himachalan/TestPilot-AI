import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Empty } from './ui.jsx'

export default function SensorChart({ readings = [], dataKey, color = '#c8000f' }) {
  if (!readings.length) return <Empty>No sensor readings yet.</Empty>
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={readings}>
        <CartesianGrid stroke="#e1e4e8" />
        <XAxis dataKey="id" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" domain={['auto', 'auto']} />
        <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid #e1e4e8' }} />
        <Line dataKey={dataKey} stroke={color} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
