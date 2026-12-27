import { PARTS, MANUAL_ONLY } from '../data'

export const clean = (t: string) => t.toLowerCase().replace(/[^a-zа-я0-9]/g, '')
export const TITLES = ['Общ изглед', 'MCC-1753', 'MCC-1755', 'Клемореди']
/** Вторият изглед на MCC-1755 (4) се показва в групата на MCC-1755 (2) */
export const groupIndex = (view: number) => (view === 4 ? 2 : view)

export interface CatalogEntry {
  kind: 'part' | 'manual'
  view: number
  index: number
  id: string
  name: string
  code: string
  primary: string
  key: string
}
export interface CatalogGroup { title: string; defaultOpen: boolean; entries: CatalogEntry[] }

interface Row { id: string; name: string; description: string; errors: string[]; group: string; lines?: string[] }

function makeEntry(kind: CatalogEntry['kind'], view: number, index: number, r: Row): CatalogEntry {
  const extra = r.id === 'CN700–703' ? 'CN700 CN701 CN702 CN703' : ''
  return {
    kind, view, index, id: r.id, name: r.name,
    code: clean(r.id),
    primary: clean(`${r.id} ${r.name} ${extra}`),
    key: clean([r.id, r.name, r.description, r.errors.join(' · '), r.group, TITLES[groupIndex(view)], ...(r.lines ?? []), extra].join(' ')),
  }
}

function build(): CatalogGroup[] {
  const groups: CatalogGroup[] = TITLES.map((title, i) => ({ title, defaultOpen: i === 0 || i === 3, entries: [] }))
  PARTS.forEach((parts, k) => {
    const g = groups[groupIndex(k)]
    parts.forEach((r, i) => g.entries.push(makeEntry('part', k, i, r)))
    MANUAL_ONLY[k].forEach((r, i) => g.entries.push(makeEntry('manual', k, i, r)))
  })
  return groups
}

export const CATALOG = build()

export function filterCatalog(groups: CatalogGroup[], raw: string) {
  const q = clean(raw)
  const all = groups.flatMap((g) => g.entries)
  const exact = /^(cn|tb|sw|mcc|p)[0-9]+$/.test(q) && all.some((e) => e.code === q)
  const precise = /^(cn|tb|sw|mcc|p)[0-9]+/.test(q) && all.some((e) => e.primary.includes(q))
  const result = groups.map((g) =>
    g.entries.filter((e) => (exact ? e.code === q : (precise ? e.primary : e.key).includes(q))),
  )
  return { result, total: result.reduce((n, r) => n + r.length, 0) }
}
