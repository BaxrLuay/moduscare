import { Suspense } from 'react'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import ServicesClient, { ServiceGridFallback } from './ServicesClient'
import { SERVICES, CATEGORIES } from '@/data/services'
import { PRICE_GUIDE_YEAR } from '@/data/pricing'

const AREA_COUNT = CATEGORIES.filter(c => c.id !== 'all').length

export const metadata = {
  title: 'NDIS Support Services – Modus Care',
  description: `${SERVICES.length} person-centred NDIS supports across daily living, community, therapeutic supports and coordination, delivered across Victoria.`,
}

const DELIVERY_STEPS = [
  { num: '01', title: 'Needs assessment', body: 'We meet with you to understand your goals, preferences, and NDIS funding.' },
  { num: '02', title: 'Worker matching',  body: 'We carefully match you with workers who fit your personality and support needs.' },
  { num: '03', title: 'Support delivery', body: 'Flexible, consistent support delivered where and when you need it.' },
  { num: '04', title: 'Review and improve', body: 'Regular check-ins make sure your supports keep up with your goals.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Our support services"
        lede={`We offer ${SERVICES.length} person-centred NDIS supports across ${AREA_COUNT} areas: daily living, community, therapeutic supports and coordination.`}
        tone="sun"
        image={{
          src: '/photos/participant-laughing-hd.jpg',
          alt: 'A young man in a blue shirt laughing as he sits in his wheelchair',
          width: 2087, height: 2400, position: 'center top',
        }}
      />

      {/* ── Filter + grid ── */}
      <section className="band" aria-labelledby="browse-heading">
        <div className="wrap">
          <h2 id="browse-heading" className="sr-only">Browse services</h2>
          <Suspense fallback={<ServiceGridFallback />}>
            <ServicesClient />
          </Suspense>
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
          <div className="journey" role="list">
            <svg className="journey-connector" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M27 30 C 113 6, 199 54, 285 30 S 456 6, 542 30 S 714 54, 800 30 S 942 12, 992 30"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeDasharray="1 8" strokeLinecap="round"
              />
            </svg>
            {DELIVERY_STEPS.map(step => (
              <div key={step.num} role="listitem">
                <div className="journey-num" aria-hidden="true">{step.num}</div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '.5rem' }}>{step.title}</h3>
                <p className="text-soft" style={{ fontSize: '.92rem', maxWidth: '30ch', margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ── */}
      <section className="band band--teal">
        <div className="wrap" style={{ maxWidth: 800, textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>NDIS price limits {PRICE_GUIDE_YEAR}</h2>
          <p className="text-soft" style={{ maxWidth: '52ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            All our services are priced within the NDIS price limits. Use our budget calculator
            to estimate your weekly and annual costs.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ndis#calculator" className="btn btn--gold">Budget calculator</Link>
            <Link href="/ndis#pricing" className="btn btn--ondark">View support rates</Link>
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
