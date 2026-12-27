import { useEffect } from 'react'
import { VIEWS } from '../../data'
import { PARENT_PART, useApp } from '../../state/AppState'
import { PARTS } from '../../data'
import { hint, subtitle } from '../../lib/viewText'
import StageMap from './StageMap'
import PartInfo from './PartInfo'
import './hydro.css'

export default function HydroSection() {
  const { state, dispatch } = useApp()
  const view = state.view

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.page === null) dispatch({ type: 'unpin' })
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [state.page, dispatch])

  const back = () => dispatch({ type: 'openView', view: 0, id: PARTS[0][PARENT_PART[view]].id })

  return (
    <>
      <div className="center">
        <div className="bar">
          <div>
            <small>{subtitle(view)}</small>
            <h1>{VIEWS[view].title}</h1>
          </div>
          <div className="row">
            {view !== 0 && <button className="back" onClick={back}>← Назад</button>}
            <button
              aria-expanded={state.partsOpen}
              aria-controls="parts"
              onClick={() => dispatch({ type: 'setPartsOpen', open: !state.partsOpen })}
            >
              {state.partsOpen ? 'Затвори списъка' : 'Компоненти'}
            </button>
            <button onClick={() => dispatch({ type: 'openPage', page: 30 })}>Схема</button>
          </div>
        </div>
        <div
          className={`stage${view === 0 ? ' home' : ''}`}
          onClick={(e) => {
            if (!(e.target as Element).closest('.spot')) dispatch({ type: 'unpin' })
          }}
        >
          <StageMap />
        </div>
        <div className="stage-footer">
          <p>{hint(view)}</p>
          <div className="tools">
            <button disabled aria-label="Отдалечи">−</button>
            <button className="fit" disabled>100%</button>
            <button disabled aria-label="Приближи">+</button>
            <button disabled aria-label="Приближи избраната част">◎</button>
          </div>
        </div>
      </div>
      <article className="info">
        <PartInfo />
      </article>
    </>
  )
}
