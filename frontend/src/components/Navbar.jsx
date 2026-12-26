import { useEffect, useState } from 'react'
import { getHealth } from '../services/api.js'

const about = {
  Dashboard: 'Test health and sensor status at a glance',
  'Test generator': 'Turn a requirement into test cases',
  'Test execution': 'Run cases and review results',
  'Sensor analysis': 'Find unusual machine readings',
  'Log analyzer': 'Find and explain errors in log files',
  Reports: 'Download your testing summary',
}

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
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-white px-6 py-4">
      <div><h1 className="text-2xl font-semibold">{title}</h1><p className="text-sm text-slate-500">{about[title]}</p></div>
      <span role="status" className={`rounded-full border border-current px-3 py-1 text-xs font-medium ${online ? 'text-emerald-700' : 'text-amber-700'}`}>● {label}</span>
    </header>
  )
}
