'use client'
import { useId, useState } from 'react'
import Icon from './Icon'

// items: [{ title, content }]
// Each trigger sits in a real heading so screen-reader users can jump
// between questions. Closed panels are `inert`: their links and buttons
// can't be tabbed to while visually collapsed.
export default function Accordion({ items, allowMultiple = false, headingLevel = 3 }) {
  const [openIndexes, setOpenIndexes] = useState([])
  const baseId = useId()
  const Heading = `h${headingLevel}`

  const toggle = (i) => {
    setOpenIndexes(prev => {
      if (prev.includes(i)) return prev.filter(x => x !== i)
      return allowMultiple ? [...prev, i] : [i]
    })
  }

  return (
    <div>
      {items.map((item, i) => {
        const open = openIndexes.includes(i)
        const triggerId = `${baseId}-trigger-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={i} className="accordion-item">
            <Heading className="accordion-heading">
              <button
                type="button"
                id={triggerId}
                className="accordion-trigger"
                data-open={open ? 'true' : 'false'}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span style={{ flex: 1 }}>{item.title}</span>
                <Icon name={open ? 'minus' : 'plus'} size={18} />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="accordion-body"
              data-open={open ? 'true' : 'false'}
              inert={!open}
            >
              <div>
                <div className="accordion-body-inner">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
