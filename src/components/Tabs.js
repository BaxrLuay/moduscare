'use client'
import { useEffect, useId, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

// tabs: [{ label, content, hash? }]
// A tab with a hash is deep-linkable two ways:
//   ?<paramKey>=<hash>  — reliable across client-side navigations
//   #<hash>             — works on full page loads and native anchor jumps
// Callers using paramKey/hash must wrap <Tabs> in <Suspense>.
// Every panel stays mounted (hidden when inactive), so half-filled forms
// survive a tab switch and each tab's aria-controls points at a real panel.
// `swipe` lets a sideways swipe on a panel move to the next or previous tab.
// Leave it off for tabs that hold forms, where a stray swipe would get in the way.
export default function Tabs({ tabs, defaultTab = 0, paramKey = 'tab', swipe = false }) {
  const [active, setActive] = useState(defaultTab)
  const [slide, setSlide] = useState(undefined) // which side a swiped-in panel comes from
  const panels = useRef(null)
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

  // Listens on the panels directly because React's touch handlers can't cancel
  // the browser's own sideways gesture, which goes back a page on some devices.
  useEffect(() => {
    const el = panels.current
    if (!swipe || !el) return
    let from = null

    const start = (e) => {
      const t = e.touches[0]
      // Two fingers or a zoomed-in page means pinching or panning, and the
      // screen edges belong to the phone's own back gesture.
      const ignore = e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.05
        || t.clientX < 24 || t.clientX > window.innerWidth - 24
      from = ignore ? null : { x: t.clientX, y: t.clientY, step: 0 }
    }
    const move = (e) => {
      if (!from) return
      const dx = e.touches[0].clientX - from.x
      const dy = e.touches[0].clientY - from.y
      if (!from.step && Math.max(Math.abs(dx), Math.abs(dy)) > 6) {
        from.step = dx < 0 ? 1 : -1
        // Scrolling the page, or no tab on that side: leave it to the browser.
        if (Math.abs(dx) < Math.abs(dy) * 1.5 || !tabs[active + from.step]) from = null
      }
      if (from?.step && e.cancelable) e.preventDefault()
    }
    const end = (e) => {
      const { x, step } = from ?? {}
      from = null
      if (!step || (x - e.changedTouches[0].clientX) * step < 50) return
      setSlide(step > 0 ? 'right' : 'left')
      choose(active + step)
    }
    const cancel = () => { from = null }

    el.addEventListener('touchstart', start, { passive: true })
    el.addEventListener('touchmove', move, { passive: false })
    el.addEventListener('touchend', end)
    el.addEventListener('touchcancel', cancel)
    return () => {
      el.removeEventListener('touchstart', start)
      el.removeEventListener('touchmove', move)
      el.removeEventListener('touchend', end)
      el.removeEventListener('touchcancel', cancel)
    }
  })

  const onKeyDown = (e) => {
    const last = tabs.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft:  active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setSlide(undefined)
    choose(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div className="tab-list" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={i}
            type="button"
            ref={el => { tabRefs.current[i] = el }}
            className="tab-btn"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => { setSlide(undefined); choose(i) }}
            onKeyDown={onKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div ref={panels}>
        {tabs.map((tab, i) => (
          <div
            key={i}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={active !== i}
            data-slide={active === i ? slide : undefined}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  )
}
