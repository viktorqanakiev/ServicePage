import { useEffect, useState } from 'react'
import { CHECKLIST } from '../../data'
import { readState, saveState } from '../../lib/storage'
import DocButton from '../../components/DocButton'

const TOTAL = CHECKLIST.reduce((n, g) => n + g.items.length, 0)
const ALL_ITEMS = CHECKLIST.flatMap((g) => g.items)

export default function StartupSection() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    const st = readState()
    return Array.from({ length: TOTAL }, (_, i) => !!st.checked?.[i])
  })
  const [model, setModel] = useState(() => readState().model ?? '')
  const [notes, setNotes] = useState(() => readState().notes ?? '')
  const [persisted, setPersisted] = useState(true)

  useEffect(() => {
    setPersisted(saveState({ checked, model, notes }))
  }, [checked, model, notes])

  const done = checked.filter(Boolean).length

  const restart = () => {
    if (!window.confirm('Да се изчистят ли отметките, моделът и бележките за този пуск?')) return
    setChecked(Array(TOTAL).fill(false))
    setModel('')
    setNotes('')
  }

  const exportProtocol = () => {
    const lines = [
      'Toshiba ESTIA R32 · Проверки за първоначален пуск',
      new Date().toLocaleString('bg-BG'),
      'Хидромодул — ' + (model || 'не е попълнен'),
      '',
      ...ALL_ITEMS.map((it, i) => (checked[i] ? '[✓] ' : '[ ] ') + it.text),
      '',
      'Бележки',
      notes,
      '',
      'Помощен запис на потребителя. Не удостоверява готовност за експлоатация.',
    ]
    const url = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/plain;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'ESTIA-start.txt'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }

  let offset = 0
  return (
    <section className="workspace">
      <div className="inside">
        <small className="eyebrow">СЕРВИЗЕН СПИСЪК</small>
        <h2>Помощник за първоначален пуск</h2>
        <p>
          За квалифициран техник. Използвай монтажното ръководство на точната модификация. Този списък е помощен и не
          удостоверява готовност за пуск.
        </p>
        <div className="block">
          <div className="stat">
            <strong>Отметнати проверки  ·  {done} / {TOTAL}</strong>
            <button className="clear-btn" onClick={restart}>Изчисти</button>
          </div>
          <progress max={TOTAL} value={done} />
          <label htmlFor="unitModel">Модел от табелката на хидромодула</label>
          <input id="unitModel" placeholder="Въведи пълния модел" maxLength={80} value={model} onChange={(e) => setModel(e.target.value)} />
          <div>
            {CHECKLIST.map((g) => {
              const start = offset
              offset += g.items.length
              return (
                <div key={g.heading}>
                  <h3>{g.heading}</h3>
                  {g.warning && <p className="warning">{g.warning}</p>}
                  {g.items.map((it, j) => {
                    const idx = start + j
                    return (
                      <div className="check" key={idx}>
                        <label>
                          <input
                            type="checkbox"
                            checked={checked[idx]}
                            onChange={(e) => setChecked((c) => c.map((v, i) => (i === idx ? e.target.checked : v)))}
                          />
                          <span>{it.text}</span>
                        </label>
                        <DocButton page={it.page} />
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
          <label htmlFor="notes">Бележки от проверката</label>
          <textarea
            id="notes"
            rows={3}
            maxLength={3000}
            placeholder="Показания, кодове или нерешени проблеми"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="stat">
            <p className="note">{persisted ? 'Запазено в този браузър.' : 'Данните са налични до затваряне на страницата.'}</p>
            <button className="action" onClick={exportProtocol}>Запази протокол</button>
          </div>
        </div>
      </div>
    </section>
  )
}