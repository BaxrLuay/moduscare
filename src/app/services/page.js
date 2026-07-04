'use client'
import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import Icon from '@/components/Icon'

const SERVICES = [
  { id:'sil',             icon:'sil',             category:'accommodation', title:'Supported Independent Living',        abbr:'SIL', short:'24/7 support to live independently at home with the right level of assistance.',      body:'SIL provides funding for the support you need to live in your own home or with housemates. Our team provides round-the-clock or drop-in support tailored to your daily routines, personal care, meal prep, and household tasks, all designed to build your independence over time.' },
  { id:'sda',             icon:'sda',             category:'accommodation', title:'Specialist Disability Accommodation', abbr:'SDA', short:'Specially designed housing solutions for participants with high support needs.',      body:'SDA is specialist housing built or modified for people with extreme functional impairment. We help you understand your SDA eligibility, find suitable properties, and coordinate the transition into a home designed for your specific needs.' },
  { id:'support-coord',   icon:'coordination',    category:'coordination',  title:'Support Coordination',                abbr:'SC',  short:'Expert coordinators helping you make the most of your NDIS plan and supports.',       body:'Our registered support coordinators help you understand your NDIS plan, connect with providers, resolve issues, and build your capacity to manage your own supports. We offer both Level 1 (Support Connection) and Level 2 (Coordination) services.' },
  { id:'community',       icon:'community',       category:'community',     title:'Community Participation',             abbr:'CA',  short:'Engage with social, recreational, and civic activities that matter to you.',          body:'Community participation supports help you connect with clubs, events, education, volunteering, and social activities in your area. We match you with workers who share your interests and help you build lasting community connections.' },
  { id:'daily-living',    icon:'daily',           category:'daily',         title:'Daily Living Skills',                 abbr:'DLS', short:'Build confidence and capability in everyday tasks and independent living.',           body:'We support you to develop the skills needed for independent daily living: cooking, budgeting, time management, hygiene, and more. Sessions are practical, goal-focused, and built around what you want to achieve.' },
  { id:'personal-care',   icon:'personal-care',   category:'daily',         title:'Personal Care',                       abbr:'PC',  short:'Respectful, professional assistance with hygiene, dressing, and daily routines.',     body:'Personal care is delivered with the utmost respect and privacy. Our trained workers assist with showering, dressing, grooming, toileting, and all aspects of personal hygiene, always following your preferences and routines.' },
  { id:'household',       icon:'household',       category:'daily',         title:'Household Tasks',                     abbr:'HT',  short:'Help keeping your home clean, safe, and comfortable.',                                body:'We assist with cleaning, laundry, meal preparation, grocery shopping, and general household maintenance. Support can be regular or one-off, and is designed to keep your home environment safe and functional.' },
  { id:'employment',      icon:'employment',      category:'community',     title:'Employment Support',                  abbr:'ES',  short:'Support to find, keep, and thrive in meaningful employment.',                         body:'Our employment support helps participants prepare for work, find suitable opportunities, and maintain employment. We liaise with employers, provide on-the-job support, and help build the skills and confidence you need in the workplace.' },
  { id:'transport',       icon:'transport',       category:'daily',         title:'Transport Assistance',                abbr:'TA',  short:'Safe, reliable transport to appointments, activities, and community access.',         body:'We provide transport assistance for medical appointments, community activities, work, and education. Our drivers are trained, insured, and DBS-checked. We can also support you to use public transport independently.' },
  { id:'allied',          icon:'allied',          category:'therapeutic',   title:'Allied Health Supports',              abbr:'AH',  short:'Access to physiotherapy, occupational therapy, speech therapy, and more.',            body:'We connect participants with registered allied health professionals including physiotherapists, occupational therapists, speech pathologists, and psychologists. All services are NDIS registered and can be coordinated through your plan.' },
  { id:'early-childhood', icon:'early-childhood', category:'therapeutic',   title:'Early Childhood Supports',            abbr:'ECI', short:'Specialised early intervention supports for children under 9.',                       body:'Early Childhood Intervention (ECI) supports are designed for children aged 0–9 with developmental delays or disabilities. Our specialists work with the child and family using evidence-based approaches to maximise early developmental outcomes.' },
  { id:'meal-prep',       icon:'meal',            category:'daily',         title:'Meal Preparation',                    abbr:'MP',  short:'Nutritious meals prepared according to your dietary needs and preferences.',          body:'Our meal preparation support includes planning, shopping, cooking, and cleaning up. We cater to all dietary requirements including allergens, cultural preferences, and medical needs. We also offer cooking skill-building sessions.' },
  { id:'medication',      icon:'medication',      category:'daily',         title:'Medication Management',               abbr:'MM',  short:'Safe, reliable support with medication prompting and administration.',                body:'Trained workers assist with medication prompting, preparation, and administration (where trained). We maintain accurate records, liaise with GPs and pharmacists, and ensure medication is stored and administered safely.' },
  { id:'family-training', icon:'family',          category:'therapeutic',   title:'Family Training & Support',           abbr:'FTS', short:'Empowering families and carers with skills, knowledge, and respite.',                 body:'We provide training workshops, one-on-one coaching, and resources for families and carers of NDIS participants. Topics include NDIS navigation, behaviour support, communication strategies, and carer wellbeing.' },
  { id:'group',           icon:'group',           category:'community',     title:'Group Activities',                    abbr:'GA',  short:'Fun, inclusive group programs covering arts, sport, cooking, and more.',              body:"Our group programs offer social connection, skill-building, and fun in a supported environment. Activities include art classes, cooking groups, gardening, fitness sessions, and community outings, all tailored to participants' interests." },
  { id:'life-transitions',icon:'transitions',     category:'community',     title:'Life Stage Transitions',              abbr:'LST', short:'Support through major life changes: school, employment, relationships, housing.',     body:'We support participants through significant life transitions including leaving school, starting work, moving out, relationship changes, and ageing. Our coordinators create structured transition plans to ensure changes are positive and well-supported.' },
  { id:'behaviour',       icon:'behaviour',       category:'therapeutic',   title:'Behaviour Support',                   abbr:'BS',  short:'Evidence-based positive behaviour support for participants and families.',            body:'Our registered Behaviour Support Practitioners develop individualised Behaviour Support Plans (BSPs) using positive behaviour support principles. We work with participants, families, and support workers to understand and address the root causes of challenging behaviour.' },
  { id:'plan-mgmt',       icon:'plan-mgmt',       category:'coordination',  title:'Plan Management',                     abbr:'PM',  short:'We handle the financial administration of your NDIS plan, stress-free.',              body:'Plan Management means we take care of all the paperwork: processing invoices, making payments to your providers, and sending you monthly statements. You keep full choice and control over your supports while we handle the administration.' },
]

const CATEGORIES = [
  { id: 'all',           label: 'All Services' },
  { id: 'daily',         label: 'Daily Living' },
  { id: 'accommodation', label: 'Accommodation' },
  { id: 'community',     label: 'Community' },
  { id: 'therapeutic',   label: 'Therapeutic' },
  { id: 'coordination',  label: 'Coordination' },
]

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
            <svg className="journey-connector" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 20 C 120 -8, 240 44, 375 20 S 630 -8, 750 20 S 940 40, 1000 20"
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
