import { useEffect } from 'react'
import { PARTS, VIEWS } from '../../data'
import { MAX_SCALE, PARENT_PART, useApp } from '../../state/AppState'
import { hint, subtitle } from '../../lib/viewText'
import { stopMotion } from '../../lib/motion'
import StageMap from './StageMap'
import PartInfo from './PartInfo'
import './hydro.css'
import './hydro-extra.css'

export default function HydroSection() {
  const { state, dispatch } = useApp()
  const view = state.view
  const { scale } = state.vp

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.page === null) {
        stopMotion()
        dispatch({ type: 'unpin' })
        dispatch({ type: 'zoomTo', scale: 1 })
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [state.page, dispatch])

  const zoom = (s: number) => {
    stopMotion()
    dispatch({ type: 'zoomTo', scale: s })
  }
  const back = () => dispatch({ type: 'openView', view: 0, id: PARTS[0][PARENT_PART[view]].id })
  const focusPart = () => {
    const r = PARTS[view][state.selected].box
    const base = VIEWS[view].base
    zoom(Math.min(base[2] / r[2], base[3] / r[3]) * 0.65)
  }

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
        <StageMap />
        <div className="stage-footer">
          <p>{hint(view)}</p>
          <div className="tools">
            <button aria-label="Отдалечи" disabled={scale === 1} onClick={() => zoom(scale / 1.5)}>−</button>
            <button className="fit" title="Върни целия изглед" onClick={() => zoom(1)}>
              {Math.round(100 * scale)}%
            </button>
            <button aria-label="Приближи" disabled={scale === MAX_SCALE} onClick={() => zoom(scale * 1.5)}>+</button>
            <button title="Приближи избраната част" aria-label="Приближи избраната част" onClick={focusPart}>◎</button>
          </div>
        </div>
      </div>
      <article className="info">
        <PartInfo />
      </article>
    </>
  )
}