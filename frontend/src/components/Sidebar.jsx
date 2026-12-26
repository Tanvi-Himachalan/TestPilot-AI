import { LayoutDashboard, Sparkles, Play, Activity, FileText, ClipboardList } from 'lucide-react'
const icons = [LayoutDashboard, Sparkles, Play, Activity, FileText, ClipboardList]

export default function Sidebar({ items, current, onSelect }) {
  return (
    <aside className="bg-panel border-line border-b md:border-b-0 md:border-r md:w-60 p-4">
      <p className="text-lg font-semibold mb-4">TestPilot AI</p>
      <nav className="flex md:flex-col gap-1 overflow-x-auto">
        {items.map((name, i) => {
          const Icon = icons[i]
          return (
            <button key={name} onClick={() => onSelect(name)} aria-current={current === name ? 'page' : undefined}
              className={`flex items-center gap-3 whitespace-nowrap rounded px-3 py-2 text-sm ${current === name ? 'bg-accent text-navy font-medium' : 'hover:bg-line'}`}>
              <Icon size={18} /> {name}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
