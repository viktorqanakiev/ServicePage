import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../state/AppState'
import { CATALOG, filterCatalog, groupIndex } from '../lib/catalog'
import { stopMotion } from '../lib/motion'

export default function PartsPanel() {
  const { state, dispatch } = useApp()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<boolean[]>(() => CATALOG.map((g) => g.defaultOpen))
  const navRef = useRef<HTMLElement>(null)
  const { result, total } = useMemo(() => filterCatalog(CATALOG, query), [query])

  useEffect(() => {
    if (!state.partsOpen) setQuery('')
  }, [state.partsOpen])

  useEffect(() => {
    if (!query) return
    setOpen((prev) => prev.map((v, i) => (result[i].length ? true : v)))
  }, [query]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!state.partsOpen) return
    const gi = groupIndex(state.view)
    setOpen((prev) => (prev[gi] ? prev : prev.map((v, i) => (i === gi ? true : v))))
    if (state.pinned < 0 && state.view === 0) {
      navRef.current?.scrollTo(0, 0)
      return
    }
    const target = state.pinned >= 0 ? state.pinned : state.selected
    requestAnimationFrame(() => reveal(`${state.view}:${target}`))
  }, [state.partsOpen, state.view, state.pinned, state.selected]) // eslint-disable-line react-hooks/exhaustive-deps

  function reveal(key: string) {
    const area = navRef.current
    if (!area) return
    const terminals = area.querySelector<HTMLElement>('.terminals')
    if (state.view === 3 && terminals) {
      area.scrollTop = area.scrollHeight
      if (terminals.offsetHeight <= area.clientHeight) return
    }
    const el = area.querySelector<HTMLElement>(`[data-entry="${key}"]`)
    if (!el) return
    const r = el.getBoundingClientRect()
    const a = area.getBoundingClientRect()
    if (r.top < a.top + 36 || r.bottom > a.bottom) area.scrollTop += r.top - a.top - area.clientHeight / 2 + r.height / 2
  }

  const choose = (view: number, index: number) => {
    stopMotion()
    dispatch({ type: 'selectPart', view, index })
    if (window.innerWidth <= 830) {
      dispatch({ type: 'setPartsOpen', open: false })
      requestAnimationFrame(() => document.querySelector('.center')?.scrollIntoView({ block: 'start' }))
    }
  }

  return (
    <div className="parts" id="parts" hidden={!state.partsOpen}>
      <div className="stat">
        <strong>Компоненти</strong>
        <span className="count">{total}</span>
      </div>
      <input
        type="search"
        aria-label="Търсене във всички компоненти"
        placeholder="Част, CN или грешка…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') navRef.current?.querySelector<HTMLButtonElement>('.entry')?.click()
          if (e.key === 'Escape') {
            e.stopPropagation()
            if (query) setQuery('')
            else {
              dispatch({ type: 'setPartsOpen', open: false })
              document.querySelector<HTMLElement>('[data-go="hydro"]')?.focus()
            }
          }
        }}
      />
      <nav ref={navRef} hidden={!total}>
        {CATALOG.map((g, gi) =>
          result[gi].length ? (
            <details
              key={g.title}
              className={`catalog${gi === 3 ? ' terminals' : ''}`}
              open={open[gi]}
              onToggle={(ev) => {
                const o = (ev.currentTarget as HTMLDetailsElement).open
                setOpen((p) => (p[gi] === o ? p : p.map((v, i) => (i === gi ? o : v))))
              }}
            >
              <summary>
                {g.title}
                <small>{result[gi].length}</small>
              </summary>
              {result[gi].map((e) => {
                const sameView = e.kind === 'part' && e.view === state.view
                const shown = state.hover >= 0 ? state.hover : state.pinned
                const active = sameView && e.index === shown
                return (
                  <button
                    key={`${e.kind}-${e.view}-${e.index}`}
                    className={`entry${active ? ' active' : ''}`}
                    aria-pressed={sameView && e.index === state.pinned}
                    data-entry={e.kind === 'part' ? `${e.view}:${e.index}` : undefined}
                    onClick={() => (e.kind === 'part' ? choose(e.view, e.index) : dispatch({ type: 'openPage', page: 40 + e.view }))}
                    onPointerEnter={(ev) => {
                      if (!sameView || ev.pointerType !== 'mouse' || state.pinned >= 0) return
                      dispatch({ type: 'hover', index: e.index })
                    }}
                    onPointerLeave={() => {
                      if (sameView && state.pinned < 0) dispatch({ type: 'hover', index: -1 })
                    }}
                  >
                    <strong>{e.id}</strong>
                    <span>{e.name}</span>
                    {e.kind === 'manual' && <em>Сервизно · стр. {40 + e.view} ↗</em>}
                  </button>
                )
              })}
            </details>
          ) : null,
        )}
      </nav>
      <p className="empty" hidden={total > 0}>Няма съвпадение в списъка.</p>
    </div>
  )
}