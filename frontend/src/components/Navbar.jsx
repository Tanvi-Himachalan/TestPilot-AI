import { useEffect, useState } from 'react'
import { getHealth } from '../services/api.js'

export default function Navbar({ title }) {
  const [online, setOnline] = useState(null)
  useEffect(() => {
    const check = () => getHealth().then((d) => setOnline(d?.status === 'ok')).catch(() => setOnline(false))
    check()
    const timer = setInterval(check, 10000)
    return () => clearInterval(timer)
  }, [])
  const label = online === null ? 'Checking backend' : online ? 'Backend online' : 'Backend offline'
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
      <h1 className="text-xl font-semibold">{title}</h1>
      <span role="status" className={`text-sm ${online ? 'text-emerald-300' : 'text-amber-300'}`}>● {label}</span>
    </header>
  )
}
