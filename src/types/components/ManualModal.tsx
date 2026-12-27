import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useApp } from '../state/AppState'
import { manualPageUrl } from '../data'
import './ManualModal.css'

export default function ManualModal() {
  const { state, dispatch } = useApp()
  const n = state.page
  const [big, setBig] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const zoomRef = useRef<HTMLButtonElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (n === null) return
    const before = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    setBig(false)
    paperRef.current?.scrollTo(0, 0)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      before?.focus?.()
    }
  }, [n])

  if (n === null) return null
  const close = () => dispatch({ type: 'closePage' })
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close()
    if (e.key === 'Tab') {
      e.preventDefault()
      ;(document.activeElement === closeRef.current ? zoomRef : closeRef).current?.focus()
    }
  }

  return (
    <div className="shade" role="dialog" aria-modal="true" aria-label="Страница от ръководството" onKeyDown={onKeyDown}>
      <div className="bar">
        <strong>{`AE0-2101W  /  стр. ${n}  ·  PDF ${n + 1}`}</strong>
        <div className="row">
          <button ref={zoomRef} onClick={() => setBig((b) => !b)}>{big ? 'Побери' : 'Увеличи'}</button>
          <button ref={closeRef} className="close" aria-label="Затвори" onClick={close}>×</button>
        </div>
      </div>
      <div className="paper" ref={paperRef}>
        <img
          src={manualPageUrl(n)}
          alt="Страница от сервизното ръководство"
          className={`${n === 30 || n === 27 ? 'wide' : ''} ${big ? 'big' : ''}`}
          onClick={() => setBig((b) => !b)}
        />
      </div>
    </div>
  )
}
