'use client'
import { useEffect, useRef } from 'react'

export default function ScrollReveal({ children, className = '', pop = false, delay = 0, style = {} }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => el.classList.add('in'), delay)
        observer.unobserve(el)
      }
    }, { threshold: 0.1 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className={`${pop ? 'rv-pop' : 'rv'} ${className}`} style={style}>
      {children}
    </div>
  )
}
