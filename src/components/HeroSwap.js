'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

// Cross-fades between cut-out portraits every few seconds. Pauses while the
// pointer or keyboard focus is on it, when the tab is hidden, or by the
// visible pause button (WCAG 2.2.2). Reduced motion: shows the first only.
export default function HeroSwap({ people, interval = 4000 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setCalm(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const running = !paused && !hovered && !calm && people.length > 1
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % people.length)
    }, interval)
    return () => clearInterval(id)
  }, [running, interval, people.length])

  return (
    <div
      className="hero-swap"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {people.map((p, i) => (
        <div key={p.src} className="hero-swap-item" data-active={i === index} aria-hidden={i !== index}>
          <Image
            src={p.src}
            alt={i === index ? p.alt : ''}
            width={p.width}
            height={p.height}
            sizes="(max-width: 880px) 70vw, 420px"
            preload={i === 0}
          />
        </div>
      ))}
      {people.length > 1 && !calm && (
        <button
          type="button"
          className="hero-swap-toggle"
          onClick={() => setPaused(v => !v)}
          aria-pressed={paused}
        >
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
          <span className="sr-only">{paused ? 'Play photo slideshow' : 'Pause photo slideshow'}</span>
        </button>
      )}
    </div>
  )
}
