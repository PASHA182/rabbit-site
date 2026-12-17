import { useEffect, useRef, useState } from 'react'
import { careItems } from '../../data/care.js'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import Accordion from './Accordion.jsx'
import './CareGuide.css'

// Брейкпоинт совпадает с @media в CareGuide.css.
const TWO_COLUMNS_QUERY = '(min-width: 768px)'

export default function CareGuide() {
  const twoColumns = useMediaQuery(TWO_COLUMNS_QUERY)
  const columns = twoColumns ? 2 : 1
  const [openGroups, setOpenGroups] = useState(() => new Set([0]))
  const previousColumns = useRef(columns)

  useEffect(() => {
    if (previousColumns.current === columns) return
    previousColumns.current = columns
    // Раскладка изменилась: старые ключи групп больше не означают те же строки.
    setOpenGroups(new Set())
  }, [columns])

  function toggleGroup(group) {
    setOpenGroups((current) => {
      const next = new Set(current)
      if (next.has(group)) next.delete(group)
      else next.add(group)
      return next
    })
  }

  return (
    <div className="care-guide">
      {careItems.map((item, index) => {
        const group = Math.floor(index / columns)
        return (
          <Accordion
            key={item.id}
            item={item}
            index={index}
            group={group}
            isOpen={openGroups.has(group)}
            onToggle={() => toggleGroup(group)}
          />
        )
      })}
    </div>
  )
}
