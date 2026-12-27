'use client'
import { useEffect, useRef } from 'react'

// Fills the journey line with colour as the section scrolls through the
// viewport, and lights up each step once the fill reaches it. Exposes
// --fill (0..1) to CSS and sets data-reached on each [data-step] child.
export default function JourneyProgress({ children, className = '', role }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const steps = [...el.querySelectorAll('[data-step]')]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm) {
      el.style.setProperty('--fill', '1')
      steps.forEach(s => s.setAttribute('data-reached', 'true'))
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the top of the journey enters the lower third, 1 when its
      // bottom passes the middle of the screen.
      const start = vh * 0.8
      const end = vh * 0.45
      const span = r.height + (start - end)
      const fill = Math.min(1, Math.max(0, (start - r.top) / span))
      el.style.setProperty('--fill', fill.toFixed(3))
      steps.forEach((s, i) => {
        s.toggleAttribute('data-reached', fill >= (i + 0.35) / steps.length || fill === 1)
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className={className} role={role}>{children}</div>
}
