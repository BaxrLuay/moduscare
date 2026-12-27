'use client'
import { useEffect, useRef } from 'react'

export default function ScrollReveal({ children, className = '', pop = false, delay = 0, style = {}, role }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timer = setTimeout(() => el.classList.add('in'), delay)
        observer.disconnect()
      }
    }, { threshold: 0.1 })
    observer.observe(el)
    return () => { observer.disconnect(); clearTimeout(timer) }
  }, [delay])

  return (
    <div ref={ref} role={role} className={`${pop ? 'rv-pop' : 'rv'} ${className}`} style={style}>
      {children}
    </div>
  )
}
