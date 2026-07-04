'use client'
import { useEffect, useId, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

// tabs: [{ label, content, hash? }]
// A tab with a hash is deep-linkable two ways:
//   ?<paramKey>=<hash>  — reliable across client-side navigations
//   #<hash>             — works on full page loads and native anchor jumps
// Callers using paramKey/hash must wrap <Tabs> in <Suspense>.
export default function Tabs({ tabs, defaultTab = 0, paramKey = 'tab' }) {
  const [active, setActive] = useState(defaultTab)
  const baseId = useId()
  const tabRefs = useRef([])
  const searchParams = useSearchParams()
  const param = searchParams.get(paramKey)

  useEffect(() => {
    const select = (key) => {
      const i = tabs.findIndex(t => t.hash === key)
      if (i >= 0) setActive(i)
    }
    if (param) select(param)
    else if (window.location.hash) select(window.location.hash.slice(1))
    else setActive(defaultTab) // plain URL means default state

    const onHash = () => select(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [param, tabs, defaultTab])

  // Keep the URL in sync with manual tab choices so a later navigation to
  // ?paramKey=x is always a real change (same-URL clicks would otherwise
  // do nothing when the user has switched tabs in the meantime).
  const choose = (i) => {
    setActive(i)
    const hash = tabs[i]?.hash
    if (!hash) return
    const sp = new URLSearchParams(window.location.search)
    sp.set(paramKey, hash)
    window.history.replaceState(null, '', `${window.location.pathname}?${sp}`)
  }

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const dir = e.key === 'ArrowRight' ? 1 : -1
    const next = (active + dir + tabs.length) % tabs.length
    choose(next)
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
            onClick={() => choose(i)}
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
