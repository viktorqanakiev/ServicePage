import { createContext, useContext, useEffect, useReducer, type Dispatch, type ReactNode } from 'react'
import { PARTS, VIEWS } from '../data'
import type { SectionId } from '../types'
import { readState, saveState } from '../lib/storage'

/** За всеки изглед – индексът на „родителската“ част в общия изглед (parentPart в оригинала) */
export const PARENT_PART = [0, 0, 1, 4, 1]
export const MAX_SCALE = 6

const indexOfId = (view: number, id: string) => PARTS[view].findIndex((r) => r.id === id)
/** Начално избрана част във всеки изглед (const first в оригинала) */
export const FIRST = [0, Math.max(0, indexOfId(1, 'SW700')), Math.max(0, indexOfId(2, 'CN07')), 0, 0]

export interface Viewport { scale: number; cx: number; cy: number }

/** view() от оригинала: ограничава мащаба и центъра в рамките на изгледа */
export function clampVp(view: number, scale: number, cx: number, cy: number): Viewport {
  const s = Math.min(MAX_SCALE, Math.max(1, scale))
  const [x, y, w, h] = VIEWS[view].base
  const W = w / s
  const H = h / s
  return {
    scale: s,
    cx: Math.max(x + W / 2, Math.min(x + w - W / 2, cx)),
    cy: Math.max(y + H / 2, Math.min(y + h - H / 2, cy)),
  }
}

function zoomOn(view: number, index: number, scale: number): Viewport {
  const b = PARTS[view][index]?.box
  const [bx, by, bw, bh] = VIEWS[view].base
  const cx = b ? b[0] + b[2] / 2 : bx + bw / 2
  const cy = b ? b[1] + b[3] / 2 : by + bh / 2
  return clampVp(view, scale, cx, cy)
}

export interface AppState {
  section: SectionId
  partsOpen: boolean
  view: number
  selected: number
  pinned: number
  hover: number
  vp: Viewport
  prefs: { tips: boolean; motion: boolean }
  page: number | null
  faultFilter: { unit: string; query: string }
}

export type Action =
  | { type: 'navigate'; dest: SectionId }
  | { type: 'setPartsOpen'; open: boolean }
  | { type: 'openView'; view: number; id?: string }
  | { type: 'selectPart'; view: number; index: number }
  | { type: 'choose'; index: number; keepPin: boolean }
  | { type: 'near'; index: number }
  | { type: 'setVp'; scale: number; cx: number; cy: number }
  | { type: 'hover'; index: number }
  | { type: 'zoomTo'; scale: number; index?: number }
  | { type: 'panTo'; cx: number; cy: number }
  | { type: 'jumpToPart'; view: number; id: string }
  | { type: 'unpin' }
  | { type: 'setPref'; key: 'tips' | 'motion'; value: boolean }
  | { type: 'openPage'; page: number }
  | { type: 'closePage' }
  | { type: 'showFaults'; unit?: string; query?: string }
  | { type: 'setFaultFilter'; unit: string; query: string }

const initial: AppState = {
  section: 'hydro',
  partsOpen: false,
  view: 0,
  selected: FIRST[0],
  pinned: -1,
  hover: -1,
  vp: zoomOn(0, FIRST[0], 1),
  prefs: (() => {
    const st = readState()
    return { tips: st.tips !== false, motion: st.motion !== false }
  })(),
  page: null,
  faultFilter: { unit: '', query: '' },
}

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'navigate':
      if (a.dest !== 'hydro') return { ...s, section: a.dest, partsOpen: false, hover: -1 }
      if (s.section !== 'hydro')
        return { ...s, section: 'hydro', view: 0, selected: FIRST[0], pinned: -1, hover: -1, vp: zoomOn(0, FIRST[0], 1), partsOpen: !s.partsOpen }
      return { ...s, partsOpen: !s.partsOpen }
    case 'setPartsOpen':
      return { ...s, partsOpen: a.open, hover: a.open ? s.hover : -1 }
    case 'openView': {
      const i = a.id ? indexOfId(a.view, a.id) : -1
      const sel = i < 0 ? FIRST[a.view] : i
      return { ...s, section: 'hydro', view: a.view, selected: sel, pinned: -1, hover: -1, vp: zoomOn(a.view, sel, 1) }
    }
    case 'selectPart': {
      const keepScale = s.view === a.view && s.vp.scale > 1 ? s.vp.scale : 1
      return { ...s, section: 'hydro', view: a.view, selected: a.index, pinned: a.index, hover: -1, vp: zoomOn(a.view, a.index, keepScale) }
    }
    case 'choose':
      return { ...s, selected: a.index, pinned: a.keepPin && s.pinned >= 0 ? a.index : -1 }
    case 'near': {
      const b = PARTS[s.view][a.index].box
      const base = VIEWS[s.view].base
      const to = s.vp.scale > 1.1 ? 1 : Math.min(5, Math.min(base[2] / b[2], base[3] / b[3]) * 0.7)
      return { ...s, selected: a.index, pinned: -1, vp: zoomOn(s.view, a.index, to) }
    }
    case 'jumpToPart': {
      const i = indexOfId(a.view, a.id)
      const sel = i < 0 ? FIRST[a.view] : i
      return { ...s, section: 'hydro', view: a.view, selected: sel, pinned: sel, hover: -1, vp: zoomOn(a.view, sel, 2) }
    }
    case 'setVp':
      return { ...s, vp: clampVp(s.view, a.scale, a.cx, a.cy) }
    case 'hover':
      return s.hover === a.index ? s : { ...s, hover: a.index }
    case 'zoomTo':
      return { ...s, vp: zoomOn(s.view, a.index ?? s.selected, a.scale) }
    case 'panTo':
      return { ...s, vp: clampVp(s.view, s.vp.scale, a.cx, a.cy) }
    case 'unpin':
      return { ...s, pinned: -1, hover: -1 }
    case 'setPref':
      return { ...s, prefs: { ...s.prefs, [a.key]: a.value } }
    case 'openPage':
      return { ...s, page: a.page }
    case 'closePage':
      return { ...s, page: null }
    case 'showFaults':
      return { ...s, section: 'errors', partsOpen: false, hover: -1, faultFilter: { unit: a.unit ?? '', query: a.query ?? '' } }
    case 'setFaultFilter':
      return { ...s, faultFilter: { unit: a.unit, query: a.query } }
    default:
      return s
  }
}

const Ctx = createContext<{ state: AppState; dispatch: Dispatch<Action> } | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)
  useEffect(() => {
    saveState({ motion: state.prefs.motion, tips: state.prefs.tips })
  }, [state.prefs])
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used inside AppProvider')
  return v
}