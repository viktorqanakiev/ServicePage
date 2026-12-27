import { useApp } from '../../state/AppState'

export default function OutdoorSection() {
  const { dispatch } = useApp()
  return (
    <section className="workspace">
      <div className="inside">
        <small className="eyebrow">TOSHIBA ESTIA R32</small>
        <h2>Външно тяло</h2>
        <div className="block placeholder">
          <svg viewBox="0 0 290 180" width="255" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="22" y="16" width="246" height="138" rx="9" />
            <path d="M195 16v138M36 154v10h37v-10m139 0v10h37v-10M212 39h40m-40 10h40m-40 10h40m-40 60h40m-40 10h40" />
            <circle cx="108" cy="85" r="56" />
            <circle cx="108" cy="85" r="9" />
            <g fill="currentColor" opacity=".55">
              <path id="blade" d="M108 74Q112 27 89 40Q56 61 98 81Z" />
              <use href="#blade" transform="rotate(120 108 85)" />
              <use href="#blade" transform="rotate(240 108 85)" />
            </g>
          </svg>
          <h3>Предстои интерактивен изглед</h3>
          <p>Кодовете за грешки на външното тяло вече са достъпни в справочника.</p>
          <button className="action" onClick={() => dispatch({ type: 'showFaults', unit: 'Външно тяло' })}>
            Грешки на външното тяло →
          </button>
        </div>
      </div>
    </section>
  )
}
