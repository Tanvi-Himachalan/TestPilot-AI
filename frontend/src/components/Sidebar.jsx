import { LayoutDashboard, Sparkles, Play, Activity, FileText, ClipboardList, ShieldCheck } from 'lucide-react'
const icons = [LayoutDashboard, Sparkles, Play, Activity, FileText, ClipboardList]

export default function Sidebar({ items, current, onSelect }) {
  return (
    <aside className="bg-side text-slate-300 md:w-64 md:min-h-screen p-4">
      <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
        <span className="rounded-lg bg-accent p-2 text-white"><ShieldCheck size={22} /></span>
        <div><p className="font-semibold text-white">TestPilot AI</p><p className="text-xs text-slate-400">Industrial test platform</p></div>
      </div>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {items.map((name, i) => {
          const Icon = icons[i]
          const active = current === name
          return (
            <button key={name} onClick={() => onSelect(name)} aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 whitespace-nowrap rounded-lg border-l-4 px-3 py-2.5 text-sm ${active ? 'border-accent bg-white/10 font-medium text-white' : 'border-transparent hover:bg-white/5'}`}>
              <Icon size={18} /> {name}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
