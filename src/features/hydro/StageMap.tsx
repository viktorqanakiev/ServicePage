import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { PARTS, VIEWS, viewImageUrl } from '../../data'
import { PARENT_PART, useApp } from '../../state/AppState'
import { registerStop, stopMotion } from '../../lib/motion'

const NS = 'http://www.w3.org/2000/svg'
const FRAME_PATH =
  'M86 89 Q86 33 152 33 L1330 25 Q1415 25 1396 112 L1345 194 1374 1790 1412 1860 1412 2048 140 2048 140 194Z'

const LIT_STYLE = {
  stroke: '#3d9dff',
  strokeWidth: 2.6,
  fill: 'rgba(0,109,255,.32)',
  filter: 'drop-shadow(0 0 3px #187cff)',
} as const

const smooth = (u: number) => {
  const k = Math.min(1, Math.max(0, u))
  return k * k * (3 - 2 * k)
}
const reduceMotion = (motion: boolean) => !motion || window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Сцена: SVG със снимка и зони, подсветка, подсказка, pan/zoom и анимирани преходи между изгледите. */
export default function StageMap() {
  const { state, dispatch } = useApp()
  const view = state.view
  const v = VIEWS[view]
  const parts = PARTS[view]
  const { scale, cx, cy } = state.vp
  const [bx, by, bw, bh] = v.base
  const W = bw / scale
  const H = bh / scale
  const viewBox = [cx - W / 2, cy - H / 2, W, H].join(' ')

  const stageRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const gRef = useRef<SVGGElement>(null)
  const ghostHost = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; cx: number; cy: number; id: number } | null>(null)
  const suppress = useRef(false)
  const [dragging, setDragging] = useState(false)
  const [flying, setFlying] = useState(false)
  const [tip, setTip] = useState<{ id: string; name: string } | null>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const prev = useRef({ view, viewBox })

  useEffect(() => {
    VIEWS.forEach((x) => {
      const img = new Image()
      img.src = viewImageUrl(x.image)
    })
  }, [])

  const place = () => {
    const el = tipRef.current
    if (!el) return
    const { x, y } = pos.current
    el.style.left = Math.max(4, Math.min(window.innerWidth - el.offsetWidth - 8, x + 15)) + 'px'
    el.style.top = (y > el.offsetHeight + 20 ? y - el.offsetHeight - 13 : y + 18) + 'px'
  }
  useLayoutEffect(place, [tip])

  // Анимиран преход при смяна на изгледа (change() в оригинала)
  useLayoutEffect(() => {
    const from = prev.current.view
    if (from === view) return
    const fromBox = prev.current.viewBox
    const stage = stageRef.current
    const svg = svgRef.current
    const host = ghostHost.current
    const g = gRef.current
    if (!stage || !svg || !host || !g || reduceMotion(state.prefs.motion)) return

    const expanding = from === 0
    const returning = view === 0
    const unit = from || view
    const oldBounds = expanding ? PARTS[0][PARENT_PART[view]].box : VIEWS[from].shot
    const nextBounds = returning ? PARTS[0][PARENT_PART[unit]].box : VIEWS[view].shot
    if (!oldBounds || !nextBounds) return

    const rect = svg.getBoundingClientRect()
    const stageRect = stage.getBoundingClientRect()
    const anchor = (b: number[], vbStr: string) => {
      const vb = vbStr.split(' ').map(Number)
      const a = Math.min(rect.width / vb[2], rect.height / vb[3])
      const e = rect.left + (rect.width - vb[2] * a) / 2 - vb[0] * a
      const f = rect.top + (rect.height - vb[3] * a) / 2 - vb[1] * a
      return [
        e + (b[0] + b[2] / 2) * a - stageRect.left - stage.clientLeft,
        f + (b[1] + b[3] / 2) * a - stageRect.top - stage.clientTop,
        b[2] * a,
      ]
    }
    const old = anchor(oldBounds, fromBox)
    const next = anchor(nextBounds, viewBox)
    const left = rect.left - stageRect.left - stage.clientLeft
    const top = rect.top - stageRect.top - stage.clientTop

    const oldView = VIEWS[from]
    const ghost = document.createElementNS(NS, 'svg')
    ghost.setAttribute('viewBox', fromBox)
    ghost.setAttribute('aria-hidden', 'true')
    ghost.style.cssText =
      'position:absolute;left:2.5%;top:2.5%;width:95%;height:95%;display:block;overflow:hidden;pointer-events:none;transform-origin:0 0;z-index:2;will-change:transform,opacity'
    const img = document.createElementNS(NS, 'image')
    img.setAttribute('href', viewImageUrl(oldView.image))
    img.setAttribute('x', '0')
    img.setAttribute('y', '0')
    img.setAttribute('width', String(oldView.size[0]))
    img.setAttribute('height', String(oldView.size[1]))
    if (oldView.clip) img.setAttribute('clip-path', `url(#${oldView.clip})`)
    ghost.append(img)
    host.append(ghost)
    setFlying(true)

    const begin = performance.now()
    const duration = expanding ? 760 : returning ? 640 : 400
    let raf = 0
    let done = false
    let unregister = () => {}
    const finish = () => {
      if (done) return
      done = true
      cancelAnimationFrame(raf)
      ghost.remove()
      svg.style.transform = ''
      svg.style.opacity = ''
      g.style.opacity = ''
      setFlying(false)
      unregister()
    }
    unregister = registerStop(finish)

    const tick = (now: number) => {
      const u = Math.min(1, Math.max(0, (now - begin) / duration))
      const f = smooth(u)
      if (u >= 1) {
        finish()
        return
      }
      if (expanding || returning) {
        const X = old[0] + (next[0] - old[0]) * f
        const Y = old[1] + (next[1] - old[1]) * f
        const Wd = old[2] + (next[2] - old[2]) * f
        const align = (c: number[]) => {
          const z = Wd / c[2]
          return `translate(${X - left - (c[0] - left) * z}px,${Y - top - (c[1] - top) * z}px) scale(${z})`
        }
        ghost.style.transform = align(old)
        svg.style.transform = align(next)
      } else {
        ghost.style.transform = `translateY(${(from - view) * f * 38}px)`
        svg.style.transform = `translateY(${(view - from) * (1 - f) * 38}px)`
      }
      const phase = expanding ? 0.37 : returning ? 0.08 : 0.04
      ghost.style.opacity = String(1 - smooth((u - phase) / 0.5))
      svg.style.opacity = String(smooth((u - phase + 0.13) / 0.44))
      g.style.opacity = String(smooth((u - 0.72) / 0.28))
      raf = requestAnimationFrame(tick)
    }
    tick(begin)
    return finish
  }, [view]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    prev.current = { view, viewBox }
  })

  const clearHover = () => {
    setTip(null)
    dispatch({ type: 'hover', index: -1 })
  }

  const enter = (e: PointerEvent, i: number) => {
    if (e.pointerType !== 'mouse' || drag.current || flying) return
    dispatch({ type: 'hover', index: i })
    if (state.prefs.tips) {
      pos.current = { x: e.clientX, y: e.clientY }
      setTip({ id: parts[i].id, name: parts[i].name })
      place()
    }
  }

  // Плавно приближаване към част от общия изглед (near() в оригинала)
  const animateNear = (i: number) => {
    const [x, y, w, h] = parts[i].box
    const S = scale
    const X = cx
    const Y = cy
    const to = S > 1.1 ? 1 : Math.min(5, Math.min(bw / w, bh / h) * 0.7)
    const start = performance.now()
    let raf = 0
    let unregister = () => {}
    const step = (t: number) => {
      const k = reduceMotion(state.prefs.motion) ? 1 : Math.min(1, Math.max(0, (t - start) / 490))
      const f = k * k * (3 - 2 * k)
      dispatch({ type: 'setVp', scale: S + (to - S) * f, cx: X + (x + w / 2 - X) * f, cy: Y + (y + h / 2 - Y) * f })
      if (k < 1) raf = requestAnimationFrame(step)
      else unregister()
    }
    unregister = registerStop(() => cancelAnimationFrame(raf))
    step(start)
  }

  const onSpotClick = (i: number) => {
    if (suppress.current || flying) return
    const r = parts[i]
    stopMotion()
    if (view === 0) {
      if (r.link) {
        const [num, id] = r.link.split(':')
        setTip(null)
        dispatch({ type: 'openView', view: +num, id })
      } else {
        dispatch({ type: 'choose', index: i, keepPin: false })
        animateNear(i)
      }
    } else dispatch({ type: 'choose', index: i, keepPin: true })
  }

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!suppress.current && Math.hypot(dx, dy) < 5) return
    const svg = svgRef.current
    const ctm = svg?.getScreenCTM()
    if (!svg || !ctm) return
    if (!suppress.current) {
      suppress.current = true
      clearHover()
      svg.setPointerCapture(e.pointerId)
      setDragging(true)
    }
    dispatch({ type: 'panTo', cx: d.cx - dx / ctm.a, cy: d.cy - dy / ctm.a })
  }
  const endDrag = () => {
    drag.current = null
    setDragging(false)
  }

  return (
    <div
      ref={stageRef}
      className={`stage${view === 0 ? ' home' : ''}${flying ? ' flying' : ''}`}
      onClick={(e) => {
        if (suppress.current || flying) return
        if (!(e.target as Element).closest('.spot')) dispatch({ type: 'unpin' })
      }}
    >
      <svg
        ref={svgRef}
        className={`map${scale > 1 ? ' pan' : ''}${dragging ? ' drag' : ''}`}
        xmlns={NS}
        viewBox={viewBox}
        aria-label="Интерактивен изглед"
        onPointerDown={(e) => {
          stopMotion()
          suppress.current = false
          if (scale > 1) drag.current = { x: e.clientX, y: e.clientY, cx, cy, id: e.pointerId }
        }}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={() => {
          endDrag()
          clearHover()
        }}
        onPointerLeave={clearHover}
      >
        <defs>
          <clipPath id="stripCrop"><rect x="0" y="890" width="2048" height="646" /></clipPath>
          <clipPath id="pcbCrop"><rect x="0" y="0" width="2048" height="874" /></clipPath>
          <clipPath id="frame"><path d={FRAME_PATH} /></clipPath>
        </defs>
        <image
          href={viewImageUrl(v.image)}
          x={0} y={0} width={v.size[0]} height={v.size[1]}
          clipPath={v.clip ? `url(#${v.clip})` : undefined}
        />
        <g ref={gRef}>
          {parts.map((r, i) => {
            const lit = state.hover >= 0 ? state.hover === i : state.pinned === i
            return (
              <rect
                key={r.id}
                className={`spot${lit ? ' lit' : ''}`}
                style={lit && !dragging ? LIT_STYLE : undefined}
                vectorEffect="non-scaling-stroke"
                x={r.box[0]} y={r.box[1]} width={r.box[2]} height={r.box[3]} rx={r.rx}
                data-id={r.id}
                onPointerEnter={(e) => enter(e, i)}
                onPointerMove={(e) => {
                  if (e.pointerType !== 'mouse' || drag.current || flying) return
                  if (state.hover !== i) enter(e, i)
                  else if (tip) {
                    pos.current = { x: e.clientX, y: e.clientY }
                    place()
                  }
                }}
                onPointerLeave={clearHover}
                onClick={() => onSpotClick(i)}
              />
            )
          })}
        </g>
      </svg>
      <div ref={ghostHost} />
      <div className="tip" ref={tipRef} hidden={!tip}>
        {tip && (
          <>
            <strong>{tip.id}</strong>
            {tip.name}
          </>
        )}
      </div>
    </div>
  )
}