import type { View, Part, ManualOnlyPart, Fault, DnTopic, ChecklistGroup } from '../types'
import views from './views.json'
import parts from './parts.json'
import manualOnly from './manualOnly.json'
import faults from './faults.json'
import dn from './dn.json'
import checklist from './checklist.json'

export const VIEWS = views as View[]
export const PARTS = parts as Part[][]
export const MANUAL_ONLY = manualOnly as ManualOnlyPart[][]
export const FAULTS = faults as Fault[]
export const DN = dn as DnTopic[]
export const CHECKLIST = checklist as ChecklistGroup[]

export const manualPageUrl = (n: number) => `${import.meta.env.BASE_URL}manual/p${n}.png`
export const viewImageUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
