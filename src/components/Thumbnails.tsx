import type { Painting } from '../types/Painting'

type Props = {
  items: Painting[]
  selectedId: string
  onSelect: (id: string) => void
}

export function Thumbnails({ items, selectedId, onSelect }: Props) {
  return (
    <div className="thumbs">
      {items.map((p) => (
        <button
          key={p.id}
          className={`thumbBtn ${p.id === selectedId ? 'active' : ''}`}
          onClick={() => onSelect(p.id)}
          type="button"
        >
          <img className="thumb" src={p.thumbUrl} alt={p.title} />
        </button>
      ))}
    </div>
  )
}
