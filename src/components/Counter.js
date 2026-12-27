'use client'
import { useEffect, useRef, useState } from 'react'

export default function Counter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return
      started.current = true
      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(target)
        return
      }
      const startTime = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const ease = 1 - Math.pow(1 - progress, 4) // ease-out-quart
        setCount(Math.round(ease * target))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [target, duration])

  // The invisible copy of the final value reserves the full width up front,
  // so the surrounding sentence never reflows while the number counts up.
  // Assistive tech and no-JS readers get the final value, never a mid-count.
  return (
    <span ref={ref} style={{ display: 'inline-grid', fontVariantNumeric: 'tabular-nums' }}>
      <span aria-hidden="true" style={{ visibility: 'hidden', gridArea: '1 / 1' }}>
        {target}{suffix}
      </span>
      <span aria-hidden="true" style={{ gridArea: '1 / 1' }}>{count}{suffix}</span>
      <span className="sr-only">{target}{suffix}</span>
    </span>
  )
}
