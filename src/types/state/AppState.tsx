import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
import { PARTS } from '../data'
import type { SectionId } from '../types'

/** За всеки изглед – индексът на „родителската“ част в общия изглед (parentPart в оригинала) */
export const PARENT_PART = [0, 0, 1, 4, 1]

const indexOfId = (view: number, id: string) => PARTS[view].findIndex((r) => r.id === id)
/** Начално избрана част във всеки изглед (const first в оригинала) */
export const FIRST = [0, Math.max(0, indexOfId(1, 'SW700')), Math.max(0, indexOfId(2, 'CN07')), 0, 0]

export interface AppState {
  section: SectionId
  partsOpen: boolean
  view: number
  selected: number
  pinned: number
  page: number | null
  faultFilter: { unit: string; query: string }
}

export type Action =
  | { type: 'navigate'; dest: SectionId }
  | { type: 'setPartsOpen'; open: boolean }
  | { type: 'openView'; view: number; id?: string }
  | { type: 'selectPart'; view: number; index: number }
  | { type: 'choose'; index: number; keepPin: boolean }
  | { type: 'unpin' }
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
  page: null,
  faultFilter: { unit: '', query: '' },
}

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'navigate':
      if (a.dest !== 'hydro') return { ...s, section: a.dest, partsOpen: false }
      if (s.section !== 'hydro') return { ...s, section: 'hydro', view: 0, selected: FIRST[0], pinned: -1, partsOpen: !s.partsOpen }
      return { ...s, partsOpen: !s.partsOpen }
    case 'setPartsOpen':
      return { ...s, partsOpen: a.open }
    case 'openView': {
      const i = a.id ? indexOfId(a.view, a.id) : -1
      return { ...s, section: 'hydro', view: a.view, selected: i < 0 ? FIRST[a.view] : i, pinned: -1 }
    }
    case 'selectPart':
      return { ...s, section: 'hydro', view: a.view, selected: a.index, pinned: a.index }
    case 'choose':
      return { ...s, selected: a.index, pinned: a.keepPin && s.pinned >= 0 ? a.index : -1 }
    case 'unpin':
      return { ...s, pinned: -1 }
    case 'openPage':
      return { ...s, page: a.page }
    case 'closePage':
      return { ...s, page: null }
    case 'showFaults':
      return { ...s, section: 'errors', partsOpen: false, faultFilter: { unit: a.unit ?? '', query: a.query ?? '' } }
    case 'setFaultFilter':
      return { ...s, faultFilter: { unit: a.unit, query: a.query } }
  }
}

const Ctx = createContext<{ state: AppState; dispatch: Dispatch<Action> } | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used inside AppProvider')
  return v
}
