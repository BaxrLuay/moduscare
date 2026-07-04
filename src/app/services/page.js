'use client'
import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import Icon from '@/components/Icon'
import { SERVICES, CATEGORIES } from '@/data/services'

const INCLUDED = [
  'Personalised support plan tailored to your goals',
  'NDIS-registered, trained workers',
  'Flexible scheduling: morning, evening, weekend',
  'Regular check-ins and plan reviews',
  'Clear reporting for plan managers and coordinators',
]

const DELIVERY_STEPS = [
  { num: '01', title: 'Needs assessment', body: 'We meet with you to understand your goals, preferences, and NDIS funding.' },
  { num: '02', title: 'Worker matching',  body: 'We carefully match you with workers who fit your personality and support needs.' },
  { num: '03', title: 'Support delivery', body: 'Flexible, consistent support delivered where and when you need it.' },
  { num: '04', title: 'Review & improve', body: 'Regular check-ins ensure your supports continue to meet your evolving goals.' },
]

function ServiceCard({ svc, expanded, onToggle }) {
  return (
    <div className="card svc-card">
      <span className="svc-tile"><Icon name={svc.icon} size={22} /></span>
      <span className="svc-abbr">{svc.abbr}</span>
      <h3>{svc.title}</h3>
      <p className="text-soft" style={{ fontSize: '.9rem', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>
        {svc.short}
      </p>
      <button
        className="btn btn--quiet btn--sm"
        aria-expanded={expanded}
        aria-controls={`spot-${svc.id}`}
        onClick={onToggle}
      >
        {expanded ? 'Close' : 'Details'} <Icon name={expanded ? 'minus' : 'plus'} size={15} />
      </button>
    </div>
  )
}

function Spotlight({ svc }) {
  return (
    <div className="svc-spot" id={`spot-${svc.id}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', marginBottom: '1rem' }}>
        <span className="svc-tile" style={{ marginBottom: 0, background: 'var(--color-surface)' }}>
          <Icon name={svc.icon} size={22} />
        </span>
        <h3 style={{ margin: 0 }}>{svc.title}</h3>
      </div>
      <p className="text-soft" style={{ maxWidth: '70ch', lineHeight: 1.8, marginBottom: '1.5rem' }}>
        {svc.body}
      </p>
      <p className="form-heading" style={{ fontSize: '.95rem', marginBottom: '.75rem' }}>What's included:</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', marginBottom: '1.75rem' }}>
        {INCLUDED.map(item => (
          <div key={item} className="check-row">
            <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
            <span>{item}</span>
          </div>
        ))}
      </div>
      <Link href="/contact" className="btn">Enquire about this service</Link>
    </div>
  )
}

function ServicesContent() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedId, setExpandedId] = useState(null)
  const searchParams = useSearchParams()
  const catParam = searchParams.get('cat')

  // Deep links pre-select the matching filter. ?cat= is the reliable signal
  // across client-side navigations (pushState does not fire hashchange);
  // the #hash is kept as a fallback for direct loads and old links.
  useEffect(() => {
    const apply = (key) => {
      if (CATEGORIES.some(c => c.id === key)) {
        setActiveCategory(key)
        setExpandedId(null)
      }
    }
    if (catParam) apply(catParam)
    else if (window.location.hash) apply(window.location.hash.slice(1))
    else apply('all') // plain URL means no filter

    const onHash = () => apply(window.location.hash.slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [catParam])

  const selectCategory = (id) => {
    setActiveCategory(id)
    setExpandedId(null)
    const url = id === 'all' ? window.location.pathname : `?cat=${id}`
    window.history.replaceState(null, '', url)
  }

  const filtered = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory)

  return (
    <>
      {/* ── Page hero ── */}
      <section className="band--ink" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <div className="wrap">
          <p className="kicker" style={{ marginBottom: '.75rem' }}>18 NDIS services</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', marginBottom: '1rem', maxWidth: '18ch' }}>
            Our support services
          </h1>
          <p className="text-soft" style={{ fontSize: '1.1rem', maxWidth: '58ch', margin: 0, lineHeight: 1.7 }}>
            Comprehensive, person-centred NDIS supports across daily living, accommodation,
            community, therapeutic, and coordination categories.
          </p>
        </div>
      </section>

      {/* ── Filter + grid ── */}
      <section className="band">
        <div className="wrap">
          {/* Anchor targets for nav/footer category links */}
          {['daily', 'accommodation', 'community', 'therapeutic', 'coordination'].map(id => (
            <span key={id} id={id} aria-hidden="true" />
          ))}

          <div className="tab-list" role="group" aria-label="Filter services by category">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className="tab-btn"
                data-active={activeCategory === cat.id ? 'true' : 'false'}
                aria-pressed={activeCategory === cat.id}
                onClick={() => selectCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-soft" style={{ fontSize: '.9rem', marginBottom: '1.75rem' }}>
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
        </div>
      </section>

      {/* ── Delivery approach ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <div style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Our service delivery approach</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              The same four steps behind every support we deliver.
            </p>
          </div>
          <div className="journey">
            <svg className="journey-connector" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M27 30 C 113 6, 199 54, 285 30 S 456 6, 542 30 S 714 54, 800 30 S 942 12, 992 30"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeDasharray="1 8" strokeLinecap="round"
              />
            </svg>
            {DELIVERY_STEPS.map(step => (
              <div key={step.num}>
                <div className="journey-num">{step.num}</div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '.5rem' }}>{step.title}</h3>
                <p className="text-soft" style={{ fontSize: '.9rem', maxWidth: '30ch', margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ── */}
      <section className="band band--teal">
        <div className="wrap" style={{ maxWidth: 800, textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>NDIS price guide 2024–25</h2>
          <p className="text-soft" style={{ maxWidth: '52ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            All our services are priced within the NDIS price guide. Use our budget calculator
            to estimate your weekly and annual costs.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ndis#calculator" className="btn btn--gold">Budget calculator</Link>
            <Link href="/ndis#pricing" className="btn btn--ondark">View price guide</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Not sure which service is right for you?</h2>
          <p className="text-soft" style={{ maxWidth: '50ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Our team can walk you through your NDIS plan and recommend the best supports
            for your goals. Free, no obligation.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn">Talk to us</Link>
            <Link href="/ndis" className="btn btn--quiet">NDIS info hub</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default function ServicesPage() {
  return (
    <Suspense fallback={null}>
      <ServicesContent />
    </Suspense>
  )
}
