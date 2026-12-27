import { useMemo } from 'react'
import { FAULTS, PARTS, VIEWS } from '../../data'
import { clean } from '../../lib/catalog'
import { useApp } from '../../state/AppState'
import DocButton from '../../components/DocButton'

/** Части (изглед, id), чието поле „грешки“ съдържа кода – като linked() в оригинала. */
function linked(code: string): [number, string][] {
  const out: [number, string][] = []
  const seen = new Set<string>()
  for (let k = 1; k <= 4; k++) {
    for (const r of PARTS[k]) {
      if (r.errors.includes(code) && !seen.has(r.id)) {
        seen.add(r.id)
        out.push([k, r.id])
      }
    }
  }
  return out
}

export default function FaultsSection() {
  const { state, dispatch } = useApp()
  const { unit, query } = state.faultFilter
  const setFilter = (u: string, q: string) => dispatch({ type: 'setFaultFilter', unit: u, query: q })

  const matches = useMemo(() => {
    const q = clean(query)
    return FAULTS.filter((f) => (!unit || unit === f.source) && clean(`${f.code} ${f.text} ${f.source}`).includes(q))
  }, [unit, query])

  return (
    <section className="workspace">
      <div className="inside">
        <small className="eyebrow">СЕРВИЗНО РЪКОВОДСТВО · AE0-2101W</small>
        <h2>Грешки</h2>
        <p>Избери код за описание и диагностична схема, когато е налична. Самият код не доказва повреда на конкретна част.</p>
        <div className="block">
          <div className="filters">
            <input
              type="search"
              aria-label="Търси код или описание"
              placeholder="Код или описание, например F32"
              value={query}
              onChange={(e) => setFilter(unit, e.target.value)}
            />
            <select aria-label="Източник на грешката" value={unit} onChange={(e) => setFilter(e.target.value, query)}>
              <option value="">Всички</option>
              <option>Хидромодул</option>
              <option>Външно тяло</option>
              <option>Контролер</option>
            </select>
          </div>
          <div className="stat">
            <small className="eyebrow found">Намерени кодове  ·  {matches.length} / {FAULTS.length}</small>
            <button className="clear-btn" onClick={() => setFilter('', '')}>Изчисти филтрите</button>
          </div>
          <div className="fault-list">
            {matches.map((f) => (
              <details className="fault" key={f.code} open={matches.length === 1}>
                <summary>
                  <b>{f.code}</b>
                  <strong>{f.text}</strong>
                  <span>{f.source}</span>
                </summary>
                <div className="refs">
                  <DocButton page={f.page} label={`Описание · стр. ${f.page}`} />
                  {f.diagPage ? <DocButton page={f.diagPage} label={`Диагностика · стр. ${f.diagPage}`} /> : null}
                  {linked(f.code).map(([k, id]) => (
                    <button key={`${k}-${id}`} className="jump" onClick={() => dispatch({ type: 'jumpToPart', view: k, id })}>
                      {VIEWS[k].name} / {id} →
                    </button>
                  ))}
                </div>
              </details>
            ))}
            {matches.length === 0 && <p>Няма такъв код за избрания филтър.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}