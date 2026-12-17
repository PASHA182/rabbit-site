import { useMemo, useState } from 'react'
import { breeds } from '../../data/breeds.js'
import useReveal from '../../hooks/useReveal.js'
import { themes } from '../layout/Section.jsx'
import BreedCard from './BreedCard.jsx'
import BreedModal from './BreedModal.jsx'
import './BreedCatalog.css'

const INITIAL_LIMIT = 8

export default function BreedCatalog() {
  const [query, setQuery] = useState('')
  const [size, setSize] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('ru')
    return breeds.filter(
      (breed) =>
        breed.name.toLocaleLowerCase('ru').includes(needle) &&
        (size === 'all' || breed.size === size),
    )
  }, [query, size])

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_LIMIT)
  const controlsReveal = useReveal()
  const emptyReveal = useReveal([filtered.length === 0])

  function changeFilter(setter, value) {
    setter(value)
    setExpanded(false)
  }

  function toggleExpanded() {
    if (!expanded) {
      setExpanded(true)
      return
    }
    setExpanded(false)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('breeds')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  function openBreed(breed, rect, trigger) {
    setSelected({ breed, rect, trigger })
  }

  function closeBreed() {
    setSelected(null)
  }

  return (
    <div className="breed-catalog">
      <div
        ref={controlsReveal.ref}
        className={`breed-catalog-controls glass-card reveal${controlsReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <label className="breed-catalog-field">
          <span>Поиск по названию</span>
          <input
            className="field"
            type="search"
            value={query}
            placeholder="Например, рекс"
            onChange={(event) => changeFilter(setQuery, event.target.value)}
          />
        </label>
        <label className="breed-catalog-field">
          <span>Размер</span>
          <select
            className="field"
            value={size}
            onChange={(event) => changeFilter(setSize, event.target.value)}
          >
            <option value="all">Любой размер</option>
            <option value="small">Маленькие</option>
            <option value="medium">Средние</option>
            <option value="large">Большие</option>
          </select>
        </label>
        <span className="breed-catalog-counter" aria-live="polite">
          Показано {visible.length} из {filtered.length}
        </span>
      </div>

      {filtered.length ? (
        <div className="breed-catalog-grid">
          {visible.map((breed, index) => (
            <BreedCard key={breed.id} breed={breed} index={index} onOpen={openBreed} />
          ))}
        </div>
      ) : (
        <p
          ref={emptyReveal.ref}
          className={`breed-catalog-empty glass-card reveal${emptyReveal.isVisible ? ' reveal--visible' : ''}`}
        >
          Таких кроликов пока не нашлось. Попробуйте другой запрос 🥲
        </p>
      )}

      {filtered.length > INITIAL_LIMIT && (
        <div className="breed-catalog-more">
          <button className="neon-button" type="button" onClick={toggleExpanded}>
            {expanded ? 'Скрыть' : 'Показать больше'}
          </button>
        </div>
      )}

      {selected && (
        <BreedModal
          breed={selected.breed}
          originRect={selected.rect}
          trigger={selected.trigger}
          accent={themes.breeds.accent}
          accent2={themes.breeds.accent2}
          onClose={closeBreed}
        />
      )}
    </div>
  )
}
