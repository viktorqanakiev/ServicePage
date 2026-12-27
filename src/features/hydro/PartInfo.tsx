import { PARTS, VIEWS, viewImageUrl } from '../../data'
import { useApp } from '../../state/AppState'
import { notice } from '../../lib/viewText'

export default function PartInfo() {
  const { state, dispatch } = useApp()
  const v = VIEWS[state.view]
  const parts = PARTS[state.view]
  const idx = state.hover >= 0 && state.hover < parts.length ? state.hover : state.selected
  const p = parts[idx]
  if (!p) return null
  const [x, y, w, h] = p.box
  const aspect = 2.2
  const W = Math.max(w * 1.52, h * 1.48 * aspect, state.view ? 235 : 150)
  const H = W / aspect
  const vb = [
    Math.max(-5, Math.min(x + w / 2 - W / 2, v.size[0] - W + 5)),
    Math.max(-5, Math.min(y + h / 2 - H / 2, v.size[1] - H + 5)),
    W, H,
  ].join(' ')

  let linkEl = null
  if (p.link) {
    const [dest, id] = p.link.split(':')
    const d = Number(dest)
    const missing = !!id && !PARTS[d].some((r) => r.id === id)
    const alternate = missing && d === 2 && PARTS[4].some((r) => r.id === id)
    let label = (id ? `${VIEWS[d].name}  /  ${id}` : d === 3 ? 'Разгледай клемореда' : `Разгледай ${VIEWS[d].name}`) + '  →'
    if (missing) label = alternate ? `MCC-1755 / ${id} →` : `${id} · виж стр. ${40 + d}`
    const onClick = () =>
      alternate ? dispatch({ type: 'openView', view: 4, id })
      : missing ? dispatch({ type: 'openPage', page: 40 + d })
      : dispatch({ type: 'openView', view: d, id })
    linkEl = <button className={`link${state.view === 0 ? ' primary' : ''}`} onClick={onClick}>{label}</button>
  }

  return (
    <>
      <div className="chip">{p.id}</div>
      <h2>{p.name}</h2>
      <svg className="preview" viewBox={vb} xmlns="http://www.w3.org/2000/svg">
        <image href={viewImageUrl(v.image)} x={0} y={0} width={v.size[0]} height={v.size[1]} />
        <rect className="outline" x={x} y={y} width={w} height={h} rx={1} />
      </svg>
      <p>{p.description}</p>
      {p.lines.length > 0 && <div className="details">{p.lines.map((l, i) => <div key={i}>{l}</div>)}</div>}
      {p.errors.length > 0 && (
        <div className="err">
          Грешки{' '}
          {p.errors.map((c) => (
            <button key={c} onClick={() => dispatch({ type: 'showFaults', query: c })}>{c}</button>
          ))}
        </div>
      )}
      {linkEl}
      <div className="source">
        <small>Сервизно · AE0-2101W</small>
        <div className="pages">
          {p.pages.map((n) => (
            <button key={n} onClick={() => dispatch({ type: 'openPage', page: n })}>стр. {n}</button>
          ))}
        </div>
        <p className="note">{notice(state.view)}</p>
        <p className="note">За разпознаване на части. За свързване провери схемата на точната модификация.</p>
      </div>
    </>
  )
}