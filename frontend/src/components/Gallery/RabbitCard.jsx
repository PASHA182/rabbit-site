import { useState } from 'react'
import useReveal from '../../hooks/useReveal.js'
import './RabbitCard.css'

export default function RabbitCard({ rabbit, pending, onLike }) {
  const [broken, setBroken] = useState(false)
  const { ref, isVisible } = useReveal()
  const showPhoto = Boolean(rabbit.photo) && !broken

  return (
    <article
      ref={ref}
      className={`rabbit-card glass-card reveal${isVisible ? ' reveal--visible' : ''}`}
    >
      <div className="rabbit-card-media">
        {showPhoto ? (
          <img src={rabbit.photo} alt={rabbit.name} loading="lazy" onError={() => setBroken(true)} />
        ) : (
          <span className="rabbit-card-emoji" aria-hidden="true">{rabbit.emoji || '🐰'}</span>
        )}
      </div>
      <div className="rabbit-card-body">
        <h3 className="rabbit-card-name">{rabbit.name}</h3>
        <p className="rabbit-card-description">{rabbit.description}</p>
        <button
          className={`rabbit-card-like neon-button${rabbit.liked_by_me ? ' is-liked' : ''}`}
          type="button"
          aria-pressed={rabbit.liked_by_me}
          aria-label={rabbit.liked_by_me ? 'Убрать лайк' : 'Поставить лайк'}
          disabled={pending}
          onClick={() => onLike(rabbit)}
        >
          <span className="rabbit-card-heart" aria-hidden="true">{rabbit.liked_by_me ? '❤' : '♡'}</span>
          <span>{rabbit.likes}</span>
        </button>
      </div>
    </article>
  )
}
