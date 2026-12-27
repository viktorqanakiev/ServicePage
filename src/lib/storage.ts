const KEY = 'estia-r32-ui-v1'

export interface Stored {
  motion?: boolean
  tips?: boolean
  model?: string
  notes?: string
  checked?: boolean[]
}

export function readState(): Stored {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null') || {}
  } catch {
    return {}
  }
}

/** Връща false, ако браузърът не позволява запис (напр. частен режим). */
export function saveState(patch: Stored): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readState(), ...patch }))
    return true
  } catch {
    return false
  }
}
