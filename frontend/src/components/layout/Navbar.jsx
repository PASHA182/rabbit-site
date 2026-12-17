import { useState } from 'react'
import useActiveSection from '../../hooks/useActiveSection.js'
import './Navbar.css'

const LINKS = [
  { id: 'breeds', label: 'Породы' },
  { id: 'calc', label: 'Корм' },
  { id: 'care', label: 'Уход' },
  { id: 'quiz', label: 'Квиз' },
  { id: 'gallery', label: 'Галерея' },
  { id: 'game', label: 'Игра' },
]

export default function Navbar({ sectionIds }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  return (
    <nav className="navbar" aria-label="Навигация по сайту">
      <div className="navbar-inner">
        <a className="navbar-brand" href="#top" onClick={() => setOpen(false)}>
          <span aria-hidden="true">🐰</span> сайт про кроликов
        </a>

        <button
          className="navbar-burger"
          type="button"
          aria-expanded={open}
          aria-controls="navbar-menu"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="navbar-burger-line" />
          <span className="navbar-burger-line" />
          <span className="navbar-burger-line" />
        </button>

        <div id="navbar-menu" className={`navbar-menu${open ? ' is-open' : ''}`}>
          {LINKS.map((link) => (
            <a
              key={link.id}
              className={`navbar-link${active === link.id ? ' is-active' : ''}`}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
