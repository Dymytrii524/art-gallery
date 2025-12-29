import type { Painting } from '../types/Painting'

type Props = {
  painting: Painting
}

export function PaintingViewer({ painting }: Props) {
  return (
    <div className="viewer">
      <img className="bigImg" src={painting.imageUrl} alt={painting.title} />

      <div className="info">
        <h2 className="h2">{painting.title}</h2>
        <div className="line"><span className="k">Автор:</span> {painting.author}</div>
        <div className="line"><span className="k">Рік:</span> {painting.year}</div>
        <div className="line"><span className="k">Розмір:</span> {painting.size}</div>
        <div className="line"><span className="k">Місцезнаходження:</span> {painting.location}</div>
      </div>
    </div>
  )
}
