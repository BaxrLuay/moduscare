'use client'
import { useState } from 'react'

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
            onClick={() => toggle(i)}
          >
            <span>{item.title || item.question}</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 400, minWidth: 20 }}>
              {isOpen(i) ? '−' : '+'}
            </span>
          </button>
          <div className="accordion-body" style={{ maxHeight: isOpen(i) ? '800px' : '0' }}>
            <div className="accordion-body-inner">
              {typeof item.content === 'string'
                ? <div dangerouslySetInnerHTML={{ __html: item.content }} />
                : item.content || item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
