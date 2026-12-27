'use client'
import { useEffect } from 'react'

// Feeds the pointer position (-1..1 on each axis) into --mx / --my on <html>,
// so doodles can drift a few pixels with the mouse. Mouse and trackpad only,
// and never when the visitor has asked for reduced motion.
export default function PointerTilt() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || calm.matches) return

    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0
    const onMove = (e) => {
      x = (e.clientX / window.innerWidth) * 2 - 1
      y = (e.clientY / window.innerHeight) * 2 - 1
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        root.style.setProperty('--mx', x.toFixed(3))
        root.style.setProperty('--my', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])
  return null
}
