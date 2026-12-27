/** Малък регистър за текущите анимации – stopMotion() ги прекъсва всички (като в оригинала). */
const stops = new Set<() => void>()

export function registerStop(fn: () => void) {
  stops.add(fn)
  return () => {
    stops.delete(fn)
  }
}

export function stopMotion() {
  const all = [...stops]
  stops.clear()
  all.forEach((fn) => fn())
}