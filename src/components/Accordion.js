'use client'
import { useState } from 'react'
import Icon from './Icon'

export default function Accordion({ items, allowMultiple = false }) {
  const [openIndexes, setOpenIndexes] = useState([])

  const toggle = (i) => {
    if (allowMultiple) {
      setOpenIndexes(prev =>
        prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
      )
    } else {
      setOpenIndexes(prev => prev.includes(i) ? [] : [i])
    }
  }

  const isOpen = (i) => openIndexes.includes(i)

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button
            className="accordion-trigger"
            data-open={isOpen(i) ? 'true' : 'false'}
            aria-expanded={isOpen(i)}
            onClick={() => toggle(i)}
          >
            <span style={{ flex: 1 }}>{item.title || item.question}</span>
            <Icon name={isOpen(i) ? 'minus' : 'plus'} size={18} />
          </button>
          <div className="accordion-body" data-open={isOpen(i) ? 'true' : 'false'}>
            <div>
              <div className="accordion-body-inner">
                {typeof item.content === 'string'
                  ? <div dangerouslySetInnerHTML={{ __html: item.content }} />
                  : item.content || item.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
