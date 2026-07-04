'use client'
import { useEffect, useId, useRef, useState } from 'react'

// tabs: [{ label, content, hash? }] — when a tab has a hash, visiting or
// navigating to #that-hash selects it automatically (deep-linkable tabs).
export default function Tabs({ tabs, defaultTab = 0 }) {
  const [active, setActive] = useState(defaultTab)
  const baseId = useId()
  const tabRefs = useRef([])

  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash.slice(1)
      if (!h) return
      const i = tabs.findIndex(t => t.hash === h)
      if (i >= 0) setActive(i)
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [tabs])

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' ? 1 : -1
    const next = (active + dir + tabs.length) % tabs.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div className="tab-list" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={i}
            ref={el => { tabRefs.current[i] = el }}
            className="tab-btn"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${active}`}
        aria-labelledby={`${baseId}-tab-${active}`}
      >
        {tabs[active]?.content}
      </div>
    </div>
  )
}
