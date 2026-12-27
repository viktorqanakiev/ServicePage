import { useState } from 'react'
import { DN } from '../../data'
import { clean } from '../../lib/catalog'
import { saveState } from '../../lib/storage'
import { useApp } from '../../state/AppState'
import DocButton from '../../components/DocButton'

export default function SettingsSection() {
  const { state, dispatch } = useApp()
  const [query, setQuery] = useState('')
  const [persisted, setPersisted] = useState(() => saveState({}))

  const toggle = (key: 'motion' | 'tips', value: boolean) => {
    dispatch({ type: 'setPref', key, value })
    setPersisted(saveState(key === 'motion' ? { motion: value } : { tips: value }))
  }

  const q = clean(query)
  const rows = DN.filter((r) => clean(r.title + r.description).includes(q))

  return (
    <section className="workspace">
      <div className="inside">
        <small className="eyebrow">ПРЕДПОЧИТАНИЯ И СПРАВКИ</small>
        <h2>Настройки</h2>
        <div className="block pref">
          <label>
            <input type="checkbox" checked={state.prefs.motion} onChange={(e) => toggle('motion', e.target.checked)} /> Плавни преходи между снимките
          </label>
          <label>
            <input type="checkbox" checked={state.prefs.tips} onChange={(e) => toggle('tips', e.target.checked)} /> Етикет до курсора
          </label>
          <p className="note">
            {persisted ? 'Предпочитанията се пазят в този браузър.' : 'Предпочитанията важат до затваряне на страницата.'}
          </p>
        </div>

        <h3>Настройки на термопомпата</h3>
        <p>Справочник по сервизното ръководство. Тук не се променят параметри на уреда.</p>
        <div className="block">
          <input
            type="search"
            aria-label="Търсене на настройка"
            placeholder="Търси по тема или DN код, например 6B4"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div>
            {rows.map((r) => (
              <div className="setting" key={r.title}>
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.description}</p>
                </div>
                <div className="refs">
                  {r.pages.map((n) => <DocButton key={n} page={n} />)}
                </div>
              </div>
            ))}
            {rows.length === 0 && (
              <>
                <p>Няма съвпадение сред избраните теми. Виж пълните DN таблици.</p>
                {[161, 162, 163, 164, 165].map((n) => <DocButton key={n} page={n} />)}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}