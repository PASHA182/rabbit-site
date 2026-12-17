import useReveal from '../../hooks/useReveal.js'
import './Accordion.css'

export default function Accordion({ item, index, group, isOpen, onToggle }) {
  const buttonId = `care-button-${item.id}`
  const panelId = `care-panel-${item.id}`
  const { ref, isVisible } = useReveal()

  return (
    <div
      ref={ref}
      className={`care-accordion glass-card reveal${isVisible ? ' reveal--visible' : ''}${isOpen ? ' is-open' : ''}`}
      style={{ '--i': group % 6 }}
    >
      <h3 className="care-accordion-heading">
        <button
          id={buttonId}
          className="care-accordion-trigger"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="care-accordion-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span className="care-accordion-title">{item.title}</span>
          <span className="care-accordion-arrow" aria-hidden="true">▾</span>
        </button>
      </h3>
      <div
        id={panelId}
        className="care-accordion-body"
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen ? true : undefined}
      >
        <div className="care-accordion-inner">
          <p className="care-accordion-text">{item.text}</p>
        </div>
      </div>
    </div>
  )
}
