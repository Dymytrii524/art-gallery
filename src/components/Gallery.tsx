import { useEffect, useState } from 'react'
import type { Painting } from '../types/Painting'
import { PaintingViewer } from './PaintingViewer'
import { Thumbnails } from './Thumbnails'

export function Gallery() {
  const [paintings, setPaintings] = useState<Painting[]>([])
  const [selectedId, setSelectedId] = useState<string>('')

  useEffect(() => {
    fetch('/paintings.json')
      .then((r) => r.json())
      .then((data: Painting[]) => {
        setPaintings(data)
        setSelectedId(data[0]?.id ?? '')
      })
      .catch(() => {
        setPaintings([])
        setSelectedId('')
      })
  }, [])

  const selected = paintings.find((p) => p.id === selectedId) ?? null

  return (
    <div className="page">
      <h1 className="h1">Проєкт «Картинна галерея»</h1>
      <p className="muted">
        Мініатюри завантажуються з JSON через Fetch API. Натисни на картину — побачиш збільшене зображення та опис.
      </p>

      {selected ? (
        <PaintingViewer painting={selected} />
      ) : (
        <div className="card">Завантаження...</div>
      )}

      <Thumbnails
        items={paintings}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </div>
  )
}
