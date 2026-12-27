import { PARTS, VIEWS, viewImageUrl } from '../../data'
import { useApp } from '../../state/AppState'

const CLIPS = {
  frame: 'M86 89 Q86 33 152 33 L1330 25 Q1415 25 1396 112 L1345 194 1374 1790 1412 1860 1412 2048 140 2048 140 194Z',
}

/** Статичен SVG изглед със зони. Pan/zoom, hover и анимации идват в следващата стъпка. */
export default function StageMap() {
  const { state, dispatch } = useApp()
  const v = VIEWS[state.view]
  const parts = PARTS[state.view]
  const [w, h] = v.size

  return (
    <svg className="map" xmlns="http://www.w3.org/2000/svg" viewBox={v.base.join(' ')} aria-label="Интерактивен изглед">
      <defs>
        <clipPath id="stripCrop"><rect x="0" y="890" width="2048" height="646" /></clipPath>
        <clipPath id="pcbCrop"><rect x="0" y="0" width="2048" height="874" /></clipPath>
        <clipPath id="frame"><path d={CLIPS.frame} /></clipPath>
      </defs>
      <image href={viewImageUrl(v.image)} x={0} y={0} width={w} height={h} clipPath={v.clip ? `url(#${v.clip})` : undefined} />
      <g>
        {parts.map((r, i) => (
          <rect
            key={r.id}
            className={`spot${state.pinned === i ? ' lit' : ''}`}
            x={r.box[0]} y={r.box[1]} width={r.box[2]} height={r.box[3]} rx={r.rx}
            data-id={r.id}
            onClick={() => {
              if (state.view === 0) {
                if (r.link) {
                  const [num, id] = r.link.split(':')
                  dispatch({ type: 'openView', view: +num, id })
                } else dispatch({ type: 'choose', index: i, keepPin: false })
              } else dispatch({ type: 'choose', index: i, keepPin: true })
            }}
          />
        ))}
      </g>
    </svg>
  )
}
