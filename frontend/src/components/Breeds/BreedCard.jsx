import { useState } from 'react'
import { sizeLabels } from '../../data/breeds.js'
import useReveal from '../../hooks/useReveal.js'
import './BreedCard.css'

export default function BreedCard({ breed, index, onOpen }) {
  const [broken, setBroken] = useState(false)
  const { ref, isVisible } = useReveal()
  const showPhoto = Boolean(breed.img) && !broken

  function open(event) {
    onOpen(breed, event.currentTarget.getBoundingClientRect(), event.currentTarget)
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    open(event)
  }

  return (
    <article
      ref={ref}
      className={`breed-card glass-card reveal${isVisible ? ' reveal--visible' : ''}`}
      style={{ '--i': index % 8 }}
      role="button"
      tabIndex={0}
      aria-label={`Подробнее о породе ${breed.name}`}
      onClick={open}
      onKeyDown={handleKeyDown}
    >
      <div className="breed-card-media">
        {showPhoto ? (
          <img src={breed.img} alt={breed.name} loading="lazy" onError={() => setBroken(true)} />
        ) : (
          <span className="breed-card-fallback" aria-hidden="true">{breed.emoji}</span>
        )}
        <span className="breed-card-size">{sizeLabels[breed.size]}</span>
      </div>
      <div className="breed-card-body">
        <h3 className="breed-card-name">{breed.name}</h3>
        <span className="breed-card-weight">{breed.weight}</span>
        <p className="breed-card-desc">{breed.desc}</p>
      </div>
    </article>
  )
}
