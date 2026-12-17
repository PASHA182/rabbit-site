import { useCallback, useEffect, useState } from 'react'
import { fetchRabbits, toggleLike } from '../../api/rabbits.js'
import useClientId from '../../hooks/useClientId.js'
import AddRabbitForm from './AddRabbitForm.jsx'
import RabbitCard from './RabbitCard.jsx'
import './Gallery.css'

export default function Gallery() {
  const clientId = useClientId()
  const [rabbits, setRabbits] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [pendingIds, setPendingIds] = useState(() => new Set())

  const load = useCallback(
    async (showLoader = false) => {
      if (showLoader) setStatus('loading')
      try {
        const data = await fetchRabbits(clientId)
        setRabbits(data)
        setStatus('ready')
        setError('')
      } catch (caught) {
        setStatus('error')
        setError(caught.message)
      }
    },
    [clientId],
  )

  useEffect(() => {
    load(true)
  }, [load])

  async function handleLike(rabbit) {
    if (pendingIds.has(rabbit.id)) return

    const previous = rabbit
    const willLike = !rabbit.liked_by_me
    setRabbits((current) =>
      current.map((item) =>
        item.id === rabbit.id
          ? { ...item, liked_by_me: willLike, likes: item.likes + (willLike ? 1 : -1) }
          : item,
      ),
    )
    setPendingIds((current) => new Set(current).add(rabbit.id))

    try {
      const updated = await toggleLike(clientId, rabbit.id)
      // Порядок карточек не меняем: они не должны прыгать под курсором.
      setRabbits((current) =>
        current.map((item) =>
          item.id === rabbit.id
            ? { ...item, likes: updated.likes, liked_by_me: updated.liked }
            : item,
        ),
      )
    } catch (caught) {
      setRabbits((current) => current.map((item) => (item.id === rabbit.id ? previous : item)))
      setError(caught.message)
    } finally {
      setPendingIds((current) => {
        const next = new Set(current)
        next.delete(rabbit.id)
        return next
      })
    }
  }

  return (
    <div className="gallery">
      <AddRabbitForm clientId={clientId} onAdded={() => load(false)} />

      {status === 'loading' && <p className="gallery-state glass-card">Загружаем кроликов…</p>}

      {status === 'error' && (
        <div className="gallery-state gallery-state--error glass-card" role="alert">
          <p>Не удалось загрузить галерею: {error}</p>
          <button className="neon-button" type="button" onClick={() => load(true)}>Попробовать снова</button>
        </div>
      )}

      {status === 'ready' && rabbits.length === 0 && (
        <p className="gallery-state glass-card">Кроликов пока нет — добавьте первого!</p>
      )}

      {status === 'ready' && rabbits.length > 0 && (
        <div className="gallery-grid">
          {rabbits.map((rabbit, index) => (
            <div className="gallery-item" style={{ '--i': index % 8 }} key={rabbit.id}>
              <RabbitCard rabbit={rabbit} pending={pendingIds.has(rabbit.id)} onLike={handleLike} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
