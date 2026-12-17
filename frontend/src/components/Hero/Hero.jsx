import { themes } from '../layout/Section.jsx'
import './Hero.css'

// Позиции фиксированные: фон не должен «прыгать» между рендерами.
const FLOATING = [
  { char: '🐰', left: 4, top: 12, size: 3.2, delay: 0, duration: 19, opacity: 0.18, blur: 0, rotate: -12, drift: 24 },
  { char: '🥕', left: 17, top: 68, size: 2.4, delay: 3, duration: 23, opacity: 0.2, blur: 0, rotate: 18, drift: -30 },
  { char: '🐾', left: 28, top: 8, size: 2.1, delay: 6, duration: 26, opacity: 0.13, blur: 2, rotate: -20, drift: 18 },
  { char: '🌿', left: 38, top: 82, size: 2.8, delay: 1.5, duration: 21, opacity: 0.16, blur: 1, rotate: 8, drift: -22 },
  { char: '🐇', left: 51, top: 14, size: 2.2, delay: 8, duration: 25, opacity: 0.14, blur: 0, rotate: 15, drift: 26 },
  { char: '🐰', left: 64, top: 74, size: 3.6, delay: 2, duration: 20, opacity: 0.12, blur: 3, rotate: -8, drift: -28 },
  { char: '🥕', left: 78, top: 20, size: 2.6, delay: 5, duration: 24, opacity: 0.19, blur: 0, rotate: -16, drift: 20 },
  { char: '🐾', left: 91, top: 58, size: 2.2, delay: 7, duration: 27, opacity: 0.15, blur: 1, rotate: 25, drift: -24 },
  { char: '🌿', left: 9, top: 42, size: 2.5, delay: 9, duration: 22, opacity: 0.11, blur: 2, rotate: -10, drift: 30 },
  { char: '🐇', left: 23, top: 88, size: 2.9, delay: 4, duration: 28, opacity: 0.17, blur: 0, rotate: 12, drift: -18 },
  { char: '🥕', left: 34, top: 30, size: 1.9, delay: 11, duration: 25, opacity: 0.22, blur: 0, rotate: -24, drift: 22 },
  { char: '🐰', left: 46, top: 60, size: 2.4, delay: 0.5, duration: 18, opacity: 0.1, blur: 4, rotate: 6, drift: -26 },
  { char: '🌿', left: 58, top: 34, size: 2.1, delay: 10, duration: 26, opacity: 0.14, blur: 1, rotate: -18, drift: 28 },
  { char: '🐾', left: 72, top: 90, size: 2.7, delay: 2.5, duration: 21, opacity: 0.18, blur: 0, rotate: 14, drift: -20 },
  { char: '🐇', left: 85, top: 8, size: 3.1, delay: 6.5, duration: 29, opacity: 0.12, blur: 2, rotate: -14, drift: 24 },
  { char: '🥕', left: 95, top: 34, size: 2.2, delay: 12, duration: 23, opacity: 0.17, blur: 0, rotate: 20, drift: -30 },
  { char: '🐰', left: 2, top: 82, size: 2.6, delay: 3.5, duration: 27, opacity: 0.13, blur: 1, rotate: -6, drift: 18 },
  { char: '🌿', left: 15, top: 23, size: 2.3, delay: 8.5, duration: 20, opacity: 0.2, blur: 0, rotate: 22, drift: -22 },
  { char: '🐾', left: 30, top: 53, size: 1.8, delay: 1, duration: 24, opacity: 0.16, blur: 2, rotate: -28, drift: 26 },
  { char: '🐇', left: 43, top: 94, size: 2.5, delay: 7.5, duration: 30, opacity: 0.11, blur: 3, rotate: 10, drift: -18 },
  { char: '🥕', left: 55, top: 5, size: 2.1, delay: 4.5, duration: 22, opacity: 0.21, blur: 0, rotate: -12, drift: 20 },
  { char: '🐰', left: 68, top: 48, size: 3.4, delay: 9.5, duration: 26, opacity: 0.09, blur: 4, rotate: -20, drift: -24 },
  { char: '🌿', left: 81, top: 76, size: 2.4, delay: 5.5, duration: 19, opacity: 0.18, blur: 0, rotate: 16, drift: 28 },
  { char: '🐾', left: 93, top: 92, size: 2.0, delay: 11.5, duration: 28, opacity: 0.14, blur: 1, rotate: -8, drift: -20 },
]

const heroTheme = themes.hero

export default function Hero() {
  return (
    <section
      id="top"
      className="hero"
      style={{
        '--accent': heroTheme.accent,
        '--accent-2': heroTheme.accent2,
        '--hero-bg': heroTheme.bg,
      }}
    >
      <div className="hero-float-layer" aria-hidden="true">
        {FLOATING.map((item, index) => (
          <span
            key={index}
            className="hero-float"
            style={{
              left: `${item.left}%`,
              top: `${item.top}%`,
              fontSize: `${item.size}rem`,
              opacity: item.opacity,
              filter: item.blur ? `blur(${item.blur}px)` : undefined,
              '--delay': `${item.delay}s`,
              '--duration': `${item.duration}s`,
              '--rotate': `${item.rotate}deg`,
              '--drift': `${item.drift}px`,
            }}
          >
            {item.char}
          </span>
        ))}
      </div>

      <div className="hero-content">
        <span className="hero-bunny" aria-hidden="true">🐰</span>
        <h1 className="hero-title">сайт про кроликов</h1>
        <p className="hero-subtitle">всё о кроликах</p>
        <a className="neon-button hero-cta" href="#breeds">Смотреть породы →</a>
      </div>
    </section>
  )
}
