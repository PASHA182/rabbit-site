import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { sizeLabels } from '../../data/breeds.js'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import './BreedModal.css'

const MOBILE_QUERY = '(max-width: 767px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

export default function BreedModal({ breed, originRect, trigger, accent, accent2, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const phaseRef = useRef('open')
  const finishedRef = useRef(false)
  const closeTimer = useRef(0)
  const frames = useRef([])

  const isMobile = useMediaQuery(MOBILE_QUERY)
  const reduceMotion = useMediaQuery(REDUCED_QUERY)
  const startLayout = useRef({ isMobile, reduceMotion, originRect })

  const [startTransform, setStartTransform] = useState('none')
  const [entered, setEntered] = useState(false)
  const [backdropVisible, setBackdropVisible] = useState(false)
  const [phase, setPhase] = useState('open')
  const [broken, setBroken] = useState(false)

  const titleId = `breed-modal-title-${breed.id}`
  const descId = `breed-modal-desc-${breed.id}`
  const showPhoto = Boolean(breed.img) && !broken

  const finishClose = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    window.clearTimeout(closeTimer.current)
    trigger?.focus?.({ preventScroll: true })
    onClose()
  }, [trigger, onClose])

  const requestClose = useCallback(() => {
    if (phaseRef.current !== 'open') return
    phaseRef.current = 'closing'
    setPhase('closing')
    setBackdropVisible(false)
    // Запасной таймер: переход не должен зависнуть, если браузер не прислал transitionend.
    closeTimer.current = window.setTimeout(finishClose, reduceMotion ? 260 : 560)
  }, [finishClose, reduceMotion])

  // FLIP считается до первого кадра, чтобы окно стартовало точно из карточки.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const initial = startLayout.current
    let start = 'none'
    if (!initial.reduceMotion) {
      if (initial.isMobile) {
        start = 'translate3d(0, 100%, 0)'
      } else if (initial.originRect) {
        const finalRect = dialog.getBoundingClientRect()
        const scaleX = finalRect.width ? initial.originRect.width / finalRect.width : 1
        const scaleY = finalRect.height ? initial.originRect.height / finalRect.height : 1
        const offsetX = initial.originRect.left - finalRect.left
        const offsetY = initial.originRect.top - finalRect.top
        start = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scaleX}, ${scaleY})`
      }
    }

    setStartTransform(start)
    const first = window.requestAnimationFrame(() => {
      const second = window.requestAnimationFrame(() => {
        setEntered(true)
        setBackdropVisible(true)
      })
      frames.current.push(second)
    })
    frames.current.push(first)

    return () => {
      frames.current.forEach((id) => window.cancelAnimationFrame(id))
      frames.current = []
    }
    // Начальную анимацию считаем один раз при открытии конкретной карточки.
  }, [])

  // Блокируем скролл и компенсируем исчезнувший скроллбар.
  useEffect(() => {
    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth

    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    body.style.overflow = 'hidden'

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }, [])

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current)
      if (!finishedRef.current) trigger?.focus?.({ preventScroll: true })
    },
    [trigger],
  )

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusables = [
        ...dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      ].filter((element) => !element.disabled)
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (!dialog.contains(active)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [requestClose])

  function handleTransitionEnd(event) {
    if (phaseRef.current !== 'closing') return
    if (event.target !== dialogRef.current) return
    if (event.propertyName !== (reduceMotion ? 'opacity' : 'transform')) return
    finishClose()
  }

  const dialogStyle = {
    transform: phase === 'closing' || !entered ? startTransform : 'none',
    opacity: phase === 'closing' || !entered ? 0 : 1,
    transformOrigin: isMobile ? 'center bottom' : 'top left',
    // Первый кадр должен сразу занять место карточки без лишнего перехода.
    transition: !entered && phase === 'open' ? 'none' : undefined,
  }

  return createPortal(
    <div className="breed-modal" style={{ '--accent': accent, '--accent-2': accent2 }}>
      <div
        className={`breed-modal-backdrop${backdropVisible && phase !== 'closing' ? ' is-visible' : ''}`}
        onClick={requestClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className="breed-modal-dialog"
        style={dialogStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onTransitionEnd={handleTransitionEnd}
      >
        <button
          ref={closeRef}
          className="breed-modal-close"
          type="button"
          aria-label="Закрыть карточку породы"
          onClick={requestClose}
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="breed-modal-body">
          <div className="breed-modal-media">
            {showPhoto ? (
              <img src={breed.img} alt={breed.name} onError={() => setBroken(true)} />
            ) : (
              <span className="breed-modal-fallback" aria-hidden="true">{breed.emoji}</span>
            )}
          </div>

          <div className="breed-modal-content">
            <h2 id={titleId} className="breed-modal-title">{breed.name}</h2>
            <div className="breed-modal-meta">
              <span className="breed-modal-chip">{breed.weight}</span>
              <span className="breed-modal-chip">{sizeLabels[breed.size]}</span>
            </div>
            <p id={descId} className="breed-modal-desc">{breed.desc}</p>

            <div className="breed-modal-about">
              <h3 className="breed-modal-about-title">О породе</h3>
              <dl className="breed-modal-facts">
                <div>
                  <dt>Родина</dt>
                  <dd>{breed.origin}</dd>
                </div>
                <div>
                  <dt>Живут</dt>
                  <dd>{breed.lifespan}</dd>
                </div>
                <div>
                  <dt>Характер</dt>
                  <dd>{breed.temperament}</dd>
                </div>
                <div>
                  <dt>Шерсть</dt>
                  <dd>{breed.coat}</dd>
                </div>
                <div className="breed-modal-fact breed-modal-fact--wide">
                  <dt>Интересное</dt>
                  <dd>{breed.fact}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
