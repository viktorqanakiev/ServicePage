export interface View {
  id: 'hydro' | 'mcc1753' | 'mcc1755' | 'terminals' | 'mcc1755b'
  name: string
  title: string
  image: string
  size: [number, number]
  base: [number, number, number, number]
  shot: [number, number, number, number] | null
  clip: 'frame' | 'stripCrop' | 'pcbCrop' | null
  manualPage: number | null
}

/** Link format: "<viewIndex>:<partId>"; partId may be empty */
export interface Part {
  id: string
  name: string
  box: [number, number, number, number]
  description: string
  pages: number[]
  group: string
  errors: string[]
  link: string | null
  lines: string[]
  rx: number
}

export interface ManualOnlyPart {
  id: string
  name: string
  description: string
  pages: number[]
  group: string
  errors: string[]
  link: string | null
}

export interface Fault {
  code: string
  text: string
  source: 'Хидромодул' | 'Външно тяло' | 'Контролер'
  page: number
  diagPage: number | null
}

export interface DnTopic { title: string; description: string; pages: number[] }

export interface ChecklistGroup {
  heading: string
  warning: string | null
  items: { text: string; page: number }[]
}

export type SectionId = 'hydro' | 'outdoor' | 'start' | 'settings' | 'errors'
