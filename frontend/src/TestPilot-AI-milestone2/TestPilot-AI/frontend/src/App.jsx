import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TestGenerator from './pages/TestGenerator.jsx'
import TestExecution from './pages/TestExecution.jsx'
import SensorAnalysis from './pages/SensorAnalysis.jsx'
import LogAnalyzer from './pages/LogAnalyzer.jsx'
import Reports from './pages/Reports.jsx'

const pages = {
  Dashboard, 'Test generator': TestGenerator, 'Test execution': TestExecution,
  'Sensor analysis': SensorAnalysis, 'Log analyzer': LogAnalyzer, Reports,
}

export default function App() {
  const [current, setCurrent] = useState('Dashboard')
  const Page = pages[current]
  return (
    <div className="min-h-screen md:flex">
      <Sidebar items={Object.keys(pages)} current={current} onSelect={setCurrent} />
      <div className="flex-1 min-w-0">
        <Navbar title={current} />
        <main className="p-6"><Page /></main>
      </div>
    </div>
  )
}
