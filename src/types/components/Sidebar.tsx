import { Fragment } from 'react'
import type { SectionId } from '../types'
import { useApp } from '../state/AppState'
import PartsPanel from './PartsPanel'
import './Sidebar.css'

const ITEMS: { id: SectionId; label: string; icon: string }[] = [
  { id: 'hydro', label: 'Хидромодул', icon: 'M5 2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8M8 20v2m8-2v2M15 15h.01' },
  { id: 'outdoor', label: 'Външно тяло', icon: 'M1.5 4h21v15h-21zM9 7v9m-4-7 8 5m0-5-8 5M17 8h2m-2 4h2M5 19v2m14-2v2' },
  { id: 'start', label: 'Помощник за първоначален пуск', icon: 'M8 5H5v16h14V5h-3M8 3h8v4H8zM8 14l3 3 5-6' },
  { id: 'settings', label: 'Настройки', icon: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8' },
  { id: 'errors', label: 'Грешки', icon: 'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3zM12 9v5m0 3v.2' },
]

export default function Sidebar() {
  const { state, dispatch } = useApp()
  return (
    <aside className="sidebar">
      <div className={`menu${state.partsOpen ? ' expanded' : ''}`} role="navigation" aria-label="Раздели">
        {ITEMS.map((it) => (
          <Fragment key={it.id}>
            <button
              data-go={it.id}
              aria-current={state.section === it.id ? 'page' : undefined}
              {...(it.id === 'hydro' ? { 'aria-expanded': state.partsOpen, 'aria-controls': 'parts' } : {})}
              onClick={() => dispatch({ type: 'navigate', dest: it.id })}
            >
              <svg viewBox="0 0 24 24"><path d={it.icon} /></svg>
              <span>{it.label}</span>
            </button>
            {it.id === 'hydro' && <PartsPanel />}
          </Fragment>
        ))}
      </div>
    </aside>
  )
}
