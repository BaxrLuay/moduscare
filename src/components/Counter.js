'use client'
import { useEffect, useRef, useState } from 'react'

export default function Counter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setCount(target)
          return
        }
        const startTime = Date.now()
        const tick = () => {
          const elapsed  = Date.now() - startTime
          const progress = Math.min(elapsed / duration, 1)
          const ease     = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(ease * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}
