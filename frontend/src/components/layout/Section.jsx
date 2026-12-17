import useReveal from '../../hooks/useReveal.js'
import './Section.css'

// Палитры задают цвета accent и фон каждой секции.
export const themes = {
  hero: {
    accent: '#ff4fa3',
    accent2: '#b06bff',
    edge: '#1a1038',
    bg: 'linear-gradient(180deg, #1a1038 0%, #29124f 100%)',
  },
  breeds: {
    accent: '#d46bff',
    accent2: '#7c6bff',
    edge: '#1d1038',
    bg: 'linear-gradient(180deg, #1d1038 0%, #181146 100%)',
  },
  calc: {
    accent: '#2ce5d0',
    accent2: '#4fb8ff',
    edge: '#082a33',
    bg: 'linear-gradient(180deg, #082a33 0%, #0b2440 100%)',
  },
  care: {
    accent: '#6ee87a',
    accent2: '#c6f24e',
    edge: '#0f2a1d',
    bg: 'linear-gradient(180deg, #0f2a1d 0%, #172d18 100%)',
  },
  quiz: {
    accent: '#ff9f43',
    accent2: '#ffd166',
    edge: '#35200e',
    bg: 'linear-gradient(180deg, #35200e 0%, #3b2712 100%)',
  },
  gallery: {
    accent: '#ff4f9a',
    accent2: '#ff8ac2',
    edge: '#301029',
    bg: 'linear-gradient(180deg, #301029 0%, #38143c 100%)',
  },
  game: {
    accent: '#4c8dff',
    accent2: '#57e6ff',
    edge: '#0c1c3a',
    bg: 'linear-gradient(180deg, #0c1c3a 0%, #0a2145 100%)',
  },
}

export default function Section({ id, theme, title, subtitle, children }) {
  const { ref, isVisible } = useReveal()
  const palette = themes[theme] ?? themes.breeds

  return (
    <section
      id={id}
      className="section"
      style={{
        '--accent': palette.accent,
        '--accent-2': palette.accent2,
        '--section-edge': palette.edge,
        '--section-bg': palette.bg,
      }}
    >
      <div className="section-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" focusable="false">
          <path d="M0,30 C240,66 480,-6 720,26 C960,58 1200,6 1440,34 L1440,64 L0,64 Z" fill="var(--section-edge)" />
        </svg>
      </div>

      <div className="section-inner">
        <header
          ref={ref}
          className={`section-header reveal${isVisible ? ' reveal--visible' : ''}`}
        >
          <span className="section-kicker" aria-hidden="true">✦</span>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
