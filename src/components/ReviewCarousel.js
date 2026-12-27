'use client'
import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'

// One review at a time, gliding sideways on its own. Follows the WAI-ARIA
// carousel pattern: a visible pause button, rotation stops on hover or focus,
// hidden slides are inert, and the live region only speaks when not rotating.
export default function ReviewCarousel({ reviews, label = 'What people say', interval = 7000 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setCalm(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const rotating = !paused && !held && !calm
  useEffect(() => {
    if (!rotating) return
    const id = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % reviews.length)
    }, interval)
    return () => clearInterval(id)
  }, [rotating, interval, reviews.length])

  const go = (step) => setIndex(i => (i + step + reviews.length) % reviews.length)

  return (
    <section
      className="reviews"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false) }}
    >
      <div className="reviews-viewport">
        <div className="reviews-track" style={{ transform: `translateX(-${index * 100}%)` }} aria-live={rotating ? 'off' : 'polite'}>
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="review-card"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${reviews.length}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <span className="review-mark" aria-hidden="true">“</span>
              <blockquote className="review-quote">{r.quote}</blockquote>
              <figcaption className="review-by">
                <span className="review-avatar" aria-hidden="true">{r.name[0]}</span>
                <span>
                  <strong>{r.name}</strong>
                  <span className="review-role">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="reviews-controls">
        <button type="button" className="round-btn" onClick={() => go(-1)}>
          <Icon name="arrow" size={18} style={{ transform: 'rotate(180deg)' }} />
          <span className="sr-only">Previous review</span>
        </button>
        <div className="reviews-dots">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              className="reviews-dot"
              aria-current={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="sr-only">Show review {i + 1}</span>
            </button>
          ))}
        </div>
        <button type="button" className="round-btn" onClick={() => go(1)}>
          <Icon name="arrow" size={18} />
          <span className="sr-only">Next review</span>
        </button>
        {!calm && (
          <button type="button" className="round-btn" onClick={() => setPaused(v => !v)} aria-pressed={paused}>
            <span aria-hidden="true" style={{ fontSize: '.8rem' }}>{paused ? '▶' : '❚❚'}</span>
            <span className="sr-only">{paused ? 'Start rotating reviews' : 'Stop rotating reviews'}</span>
          </button>
        )}
      </div>
    </section>
  )
}
