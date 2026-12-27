'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import Icon from '@/components/Icon'
import { SERVICES, CATEGORIES } from '@/data/services'

const INCLUDED = [
  'Personalised support plan tailored to your goals',
  'Trained workers, matched to you',
  'Flexible scheduling: morning, evening, weekend',
  'Regular check-ins and plan reviews',
  'Clear reporting for plan managers and coordinators',
]

// Every service has its own photo in the expanded detail panel, keyed by service id.
// `pos` keeps the subject in frame in both the tall and the wide phone crop.
const SERVICE_PHOTOS = {
  'support-coord':   { src: '/photos/coordination-planner-hd.jpg', w: 2400, h: 1600, pos: 'center', alt: 'An open monthly planner with two felt-tip pens' },
  community:         { src: '/photos/community-fishing-hd.jpg', w: 1586, h: 2400, pos: 'center 60%', alt: 'Three men fishing from a waterfront railing, one of them in a wheelchair' },
  'daily-living':    { src: '/photos/daily-living-hd.jpg', w: 1594, h: 2400, pos: 'center 35%', alt: 'An older man washing up at his kitchen sink' },
  'personal-care':   { src: '/photos/service-personal-care.jpg', w: 2400, h: 1600, pos: '48% center', alt: 'A clean white towel and a bath brush hanging on a bathroom rail' },
  household:         { src: '/photos/service-household.jpg', w: 1800, h: 2400, pos: 'center 100%', alt: 'A laundry basket full of colourful clothes' },
  employment:        { src: '/photos/service-employment.jpg', w: 2400, h: 1602, pos: '37% 40%', alt: 'A smiling man in a wheelchair holding a tablet in an office' },
  transport:         { src: '/photos/service-transport.jpg', w: 2020, h: 1867, pos: 'center', alt: 'A driver standing at the wheelchair lift of an accessible van' },
  allied:            { src: '/photos/therapeutic-brace-hd.jpg', w: 2400, h: 1600, pos: '60% center', alt: 'A clinician adjusting the straps on a custom leg brace' },
  'early-childhood': { src: '/photos/service-early-childhood.jpg', w: 1600, h: 2400, pos: 'center 92%', alt: 'Colourful wooden toy blocks on a wooden floor' },
  'meal-prep':       { src: '/photos/service-meal-prep.jpg', w: 1600, h: 2400, pos: 'center', alt: 'Chopped broccoli, carrot, capsicum and cucumber on a wooden board' },
  medication:        { src: '/photos/service-medication.jpg', w: 2400, h: 1600, pos: '70% center', alt: 'Hands opening one day of a weekly pill organiser' },
  'family-training': { src: '/photos/service-family-training.jpg', w: 2400, h: 1600, pos: '38% center', alt: 'A man helping a boy with his writing at a desk' },
  group:             { src: '/photos/service-group.jpg', w: 1136, h: 2400, pos: 'center 38%', alt: 'A pot of paint brushes and watercolours on a table covered in paintings' },
  'life-transitions':{ src: '/photos/service-life-transitions.jpg', w: 2400, h: 1600, pos: '6% center', alt: 'A man carrying a stack of moving boxes' },
}

// Without onToggle the card renders without its Details button: that's the
// server-rendered fallback shown before the filter UI hydrates.
export function ServiceCard({ svc, expanded = false, onToggle }) {
  return (
    <div className="card svc-card">
      <span className="svc-tile"><Icon name={svc.icon} size={22} /></span>
      <span className="svc-abbr">{svc.abbr}</span>
      <h3>{svc.title}</h3>
      <p className="text-soft" style={{ fontSize: '.92rem', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>
        {svc.short}
      </p>
      {onToggle && (
        <button
          type="button"
          className="btn btn--quiet btn--sm"
          aria-expanded={expanded}
          aria-controls={`spot-${svc.id}`}
          onClick={onToggle}
        >
          {expanded ? 'Close' : 'Details'}
          <span className="sr-only"> about {svc.title}</span>
          <Icon name={expanded ? 'minus' : 'plus'} size={15} />
        </button>
      )}
    </div>
  )
}

function Spotlight({ svc }) {
  const photo = SERVICE_PHOTOS[svc.id]
  return (
    <div className="svc-spot" id={`spot-${svc.id}`} role="region" aria-label={svc.title}>
      <div className="svc-spot-body">
      <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', marginBottom: '1rem' }}>
        <span className="svc-tile" style={{ marginBottom: 0, background: 'var(--color-surface)' }}>
          <Icon name={svc.icon} size={22} />
        </span>
        <p className="svc-spot-title">{svc.title}</p>
      </div>
      <p className="text-soft" style={{ maxWidth: '70ch', lineHeight: 1.8, marginBottom: '1.5rem' }}>
        {svc.body}
      </p>
      <p className="form-heading" style={{ fontSize: '.95rem', marginBottom: '.75rem' }}>What's included</p>
      <ul className="check-list" style={{ marginBottom: '1.75rem' }}>
        {INCLUDED.map(item => (
          <li key={item} className="check-row">
            <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="btn">Enquire about this service</Link>
      </div>
      {photo && (
        <div className="photo-round svc-spot-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            quality={85}
            sizes="(max-width: 880px) 90vw, 480px"
            style={{ objectPosition: photo.pos }}
          />
        </div>
      )}
    </div>
  )
}

export function ServiceGridFallback() {
  return (
    <div className="svc-grid">
      {SERVICES.map(svc => <ServiceCard key={svc.id} svc={svc} />)}
    </div>
  )
}

export default function ServicesClient() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedId, setExpandedId] = useState(null)
  const searchParams = useSearchParams()
  const catParam = searchParams.get('cat')
  const skipScrollRef = useRef(false)

  // Deep links pre-select the matching filter. ?cat= is the reliable signal
  // across client-side navigations (pushState does not fire hashchange);
  // the #hash is kept as a fallback for direct loads and old links.
  useEffect(() => {
    const apply = (key) => {
      if (CATEGORIES.some(c => c.id === key)) {
        setActiveCategory(key)
        setExpandedId(null)
        return true
      }
      return false
    }
    const key = catParam || window.location.hash.slice(1)
    const valid = key ? apply(key) : apply('all') // plain URL means no filter

    // Next's built-in hash scroll races the Suspense render and can miss the
    // anchor spans, so scroll explicitly once they are in the DOM. Filter
    // clicks set skipScrollRef: re-filtering in place must not jump the page.
    if (skipScrollRef.current) {
      skipScrollRef.current = false
    } else if (valid && key && key !== 'all') {
      requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView())
    }

    const onHash = () => apply(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [catParam])

  const selectCategory = (id) => {
    setActiveCategory(id)
    setExpandedId(null)
    const before = window.location.search
    const url = id === 'all' ? window.location.pathname : `?cat=${id}`
    window.history.replaceState(null, '', url)
    // Only a real ?cat change re-runs the effect above. Arm the skip flag
    // just for that case, or a stale flag would swallow the scroll of the
    // next genuine deep link (e.g. a nav dropdown click).
    if (window.location.search !== before) skipScrollRef.current = true
  }

  const filtered = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory)

  return (
    <>
      {/* Anchor targets for nav/footer category links */}
      {CATEGORIES.filter(c => c.id !== 'all').map(c => (
        <span key={c.id} id={c.id} aria-hidden="true" />
      ))}

      <div className="tab-list" role="group" aria-label="Filter services by category">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            type="button"
            className="tab-btn"
            data-active={activeCategory === cat.id ? 'true' : 'false'}
            aria-pressed={activeCategory === cat.id}
            onClick={() => selectCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p className="text-soft" role="status" style={{ fontSize: '.92rem', marginBottom: '1.75rem' }}>
        Showing {filtered.length} service{filtered.length !== 1 ? 's' : ''}
      </p>

      <div className="svc-grid">
        {filtered.map(svc => (
          <div key={svc.id} style={{ display: 'contents' }}>
            <ServiceCard
              svc={svc}
              expanded={expandedId === svc.id}
              onToggle={() => setExpandedId(prev => prev === svc.id ? null : svc.id)}
            />
            {expandedId === svc.id && <Spotlight svc={svc} />}
          </div>
        ))}
      </div>
    </>
  )
}
