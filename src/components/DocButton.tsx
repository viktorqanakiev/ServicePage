import { useApp } from '../state/AppState'

interface Props { page: number; label?: string }

/** Бутон, който отваря страница от ръководството в модалния прозорец. */
export default function DocButton({ page, label }: Props) {
  const { dispatch } = useApp()
  return (
    <button className="doc" onClick={() => dispatch({ type: 'openPage', page })}>
      {label ?? `стр. ${page}`}
    </button>
  )
}