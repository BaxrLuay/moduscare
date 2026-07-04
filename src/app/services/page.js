'use client'
import { useState, useEffect, useContext } from 'react'
import Link from 'next/link'
import { ModalContext } from '@/components/Providers'

export const SERVICES = [
  { id:'sil',             icon:'🏠', color:'#7B2FBE', category:'accommodation', title:'Supported Independent Living',       abbr:'SIL',      short:'24/7 support to live independently at home with the right level of assistance.',                body:'SIL provides funding for the support you need to live in your own home or with housemates. Our team provides round-the-clock or drop-in support tailored to your daily routines, personal care, meal prep, and household tasks — all designed to build your independence over time.' },
  { id:'sda',             icon:'🏗️', color:'#FF6B9D', category:'accommodation', title:'Specialist Disability Accommodation',abbr:'SDA',      short:'Specially designed housing solutions for participants with high support needs.',               body:'SDA is specialist housing built or modified for people with extreme functional impairment. We help you understand your SDA eligibility, find suitable properties, and coordinate the transition into a home designed for your specific needs.' },
  { id:'support-coord',   icon:'📋', color:'#2EC4B6', category:'coordination',  title:'Support Coordination',              abbr:'SC',       short:'Expert coordinators helping you make the most of your NDIS plan and supports.',              body:'Our registered support coordinators help you understand your NDIS plan, connect with providers, resolve issues, and build your capacity to manage your own supports. We offer both Level 1 (Support Connection) and Level 2 (Coordination) services.' },
  { id:'community',       icon:'👥', color:'#FFC947', category:'community',     title:'Community Participation',           abbr:'CA',       short:'Engage with social, recreational, and civic activities that matter to you.',                 body:'Community participation supports help you connect with clubs, events, education, volunteering, and social activities in your area. We match you with workers who share your interests and help you build lasting community connections.' },
  { id:'daily-living',    icon:'🌅', color:'#7B2FBE', category:'daily',         title:'Daily Living Skills',               abbr:'DLS',      short:'Build confidence and capability in everyday tasks and independent living.',                  body:'We support you to develop the skills needed for independent daily living — cooking, budgeting, time management, hygiene, and more. Sessions are practical, goal-focused, and built around what you want to achieve.' },
  { id:'personal-care',   icon:'💆', color:'#FF6B9D', category:'daily',         title:'Personal Care',                     abbr:'PC',       short:'Respectful, professional assistance with hygiene, dressing, and daily routines.',            body:'Personal care is delivered with the utmost respect and privacy. Our trained workers assist with showering, dressing, grooming, toileting, and all aspects of personal hygiene, always following your preferences and routines.' },
  { id:'household',       icon:'🏡', color:'#2EC4B6', category:'daily',         title:'Household Tasks',                   abbr:'HT',       short:'Help keeping your home clean, safe, and comfortable.',                                      body:'We assist with cleaning, laundry, meal preparation, grocery shopping, and general household maintenance. Support can be regular or one-off, and is designed to keep your home environment safe and functional.' },
  { id:'employment',      icon:'💼', color:'#FFC947', category:'community',     title:'Employment Support',                abbr:'ES',       short:'Support to find, keep, and thrive in meaningful employment.',                              body:'Our employment support helps participants prepare for work, find suitable opportunities, and maintain employment. We liaise with employers, provide on-the-job support, and help build the skills and confidence you need in the workplace.' },
  { id:'transport',       icon:'🚗', color:'#7B2FBE', category:'daily',         title:'Transport Assistance',              abbr:'TA',       short:'Safe, reliable transport to appointments, activities, and community access.',                body:'We provide transport assistance for medical appointments, community activities, work, and education. Our drivers are trained, insured, and DBS-checked. We can also support you to use public transport independently.' },
  { id:'allied',          icon:'🩺', color:'#FF6B9D', category:'therapeutic',   title:'Allied Health Supports',            abbr:'AH',       short:'Access to physiotherapy, occupational therapy, speech therapy, and more.',               body:'We connect participants with registered allied health professionals including physiotherapists, occupational therapists, speech pathologists, and psychologists. All services are NDIS registered and can be coordinated through your plan.' },
  { id:'early-childhood', icon:'🌱', color:'#2EC4B6', category:'therapeutic',   title:'Early Childhood Supports',          abbr:'ECI',      short:'Specialised early intervention supports for children under 9.',                           body:'Early Childhood Intervention (ECI) supports are designed for children aged 0–9 with developmental delays or disabilities. Our specialists work with the child and family using evidence-based approaches to maximise early developmental outcomes.' },
  { id:'meal-prep',       icon:'🍽️', color:'#FFC947', category:'daily',         title:'Meal Preparation',                  abbr:'MP',       short:'Nutritious meals prepared according to your dietary needs and preferences.',               body:'Our meal preparation support includes planning, shopping, cooking, and cleaning up. We cater to all dietary requirements including allergens, cultural preferences, and medical needs. We also offer cooking skill-building sessions.' },
  { id:'medication',      icon:'💊', color:'#7B2FBE', category:'daily',         title:'Medication Management',             abbr:'MM',       short:'Safe, reliable support with medication prompting and administration.',                      body:'Trained workers assist with medication prompting, preparation, and administration (where trained). We maintain accurate records, liaise with GPs and pharmacists, and ensure medication is stored and administered safely.' },
  { id:'family-training', icon:'👨‍👩‍👧', color:'#FF6B9D', category:'therapeutic',   title:'Family Training & Support',         abbr:'FTS',      short:'Empowering families and carers with skills, knowledge, and respite.',                     body:'We provide training workshops, one-on-one coaching, and resources for families and carers of NDIS participants. Topics include NDIS navigation, behaviour support, communication strategies, and carer wellbeing.' },
  { id:'group',           icon:'🎭', color:'#2EC4B6', category:'community',     title:'Group Activities',                  abbr:'GA',       short:'Fun, inclusive group programs covering arts, sport, cooking, and more.',                   body:'Our group programs offer social connection, skill-building, and fun in a supported environment. Activities include art classes, cooking groups, gardening, fitness sessions, and community outings — all tailored to participants\' interests.' },
  { id:'life-transitions', icon:'🔄', color:'#FFC947', category:'community',    title:'Life Stage Transitions',            abbr:'LST',      short:'Support through major life changes — school, employment, relationships, housing.',        body:'We support participants through significant life transitions including leaving school, starting work, moving out, relationship changes, and ageing. Our coordinators create structured transition plans to ensure changes are positive and well-supported.' },
  { id:'behaviour',       icon:'🧠', color:'#7B2FBE', category:'therapeutic',   title:'Behaviour Support',                 abbr:'BS',       short:'Evidence-based positive behaviour support for participants and families.',                 body:'Our registered Behaviour Support Practitioners develop individualised Behaviour Support Plans (BSPs) using positive behaviour support principles. We work with participants, families, and support workers to understand and address the root causes of challenging behaviour.' },
  { id:'plan-mgmt',       icon:'📊', color:'#FF6B9D', category:'coordination',  title:'Plan Management',                   abbr:'PM',       short:'We handle the financial administration of your NDIS plan, stress-free.',                  body:'Plan Management means we take care of all the paperwork — processing invoices, making payments to your providers, and sending you monthly statements. You keep full choice and control over your supports while we handle the administration.' },
]

const CATEGORIES = [
  { id: 'all',           label: 'All Services' },
  { id: 'daily',         label: 'Daily Living' },
  { id: 'accommodation', label: 'Accommodation' },
  { id: 'community',     label: 'Community' },
  { id: 'therapeutic',   label: 'Therapeutic' },
  { id: 'coordination',  label: 'Coordination' },
]

function ServiceCard({ svc }) {
  const modal = useContext(ModalContext)

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="svc-icon" style={{ background: svc.color + '18', borderColor: svc.color }}>
        <span>{svc.icon}</span>
      </div>
      {svc.abbr && (
        <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '.625rem', background: svc.color + '18', borderColor: svc.color, color: svc.color, fontSize: '.65rem' }}>
          {svc.abbr}
        </span>
      )}
      <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1rem', marginBottom: '.5rem' }}>{svc.title}</h3>
      <p style={{ color: '#6b7280', fontSize: '.875rem', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>{svc.short}</p>
      <button
        className="btn-ghost"
        style={{ fontSize: '.85rem', padding: '.5rem 1rem', alignSelf: 'flex-start' }}
        onClick={() => modal?.openModal(svc.id)}
      >
        Learn More
      </button>
    </div>
  )
}

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const { registerModal } = useContext(ModalContext) ?? {}

  useEffect(() => {
    if (!registerModal) return
    SERVICES.forEach(svc => {
      registerModal(svc.id, {
        icon: svc.icon,
        title: svc.title,
        cta: 'Enquire About This Service',
        body: `
          <span class="badge" style="background:${svc.color}18;border-color:${svc.color};color:${svc.color};font-size:.7rem;margin-bottom:1rem;display:inline-flex;">${svc.abbr || svc.category}</span>
          <p style="color:#4b5563;line-height:1.8;margin-bottom:1.5rem;">${svc.body}</p>
          <h4 style="font-family:var(--font-outfit,Outfit,sans-serif);font-size:1rem;margin-bottom:.75rem;">What's included:</h4>
          <div style="display:flex;flex-direction:column;gap:.5rem;">
            ${['Personalised support plan tailored to your goals', 'NDIS-registered, trained workers', 'Flexible scheduling — morning, evening, weekend', 'Regular check-ins and plan reviews', 'Clear reporting for plan managers and coordinators'].map(item => `
              <div class="check-row"><span class="check-icon">✓</span><span>${item}</span></div>
            `).join('')}
          </div>
        `,
      })
    })
  }, [registerModal])

  const filtered = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory)

  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{ background: '#1a1a2e', padding: '5rem 0 4rem', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="section-label" style={{ display: 'inline-flex', background: '#2EC4B6', color: '#fff', borderColor: '#2EC4B6', marginBottom: '1.5rem' }}>
            18 NDIS Services
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem,5vw,3.75rem)', marginBottom: '1.25rem' }}>
            Our <span style={{ color: '#FFC947' }}>Support Services</span>
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
            Comprehensive, person-centred NDIS supports across daily living, accommodation, community, therapeutic, and coordination categories.
          </p>
        </div>
      </section>

      {/* ── Filter + Grid ── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="wrap">
          {/* Category tabs */}
          <div className="tab-list" style={{ justifyContent: 'center', marginBottom: '3rem' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className="tab-btn"
                data-active={activeCategory === cat.id ? 'true' : 'false'}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Count */}
          <p style={{ color: '#6b7280', fontSize: '.9rem', marginBottom: '2rem', textAlign: 'center' }}>
            Showing {filtered.length} service{filtered.length !== 1 ? 's' : ''}
          </p>

          <div className="grid-3">
            {filtered.map(svc => (
              <ServiceCard key={svc.id} svc={svc} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Steps ── */}
      <section className="dot-bg" style={{ padding: '5rem 0', borderTop: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>How We Deliver</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Our service delivery approach</h2>
          </div>
          <div className="grid-4">
            {[
              { num: '01', color: '#FF6B9D', title: 'Needs Assessment',   body: 'We meet with you to understand your goals, preferences, and NDIS funding.' },
              { num: '02', color: '#FFC947', title: 'Worker Matching',     body: 'We carefully match you with workers who fit your personality and support needs.' },
              { num: '03', color: '#7B2FBE', title: 'Support Delivery',    body: 'Flexible, consistent support delivered where and when you need it.' },
              { num: '04', color: '#2EC4B6', title: 'Review & Improve',    body: 'Regular check-ins ensure your supports continue to meet your evolving goals.' },
            ].map(step => (
              <div key={step.num} style={{ textAlign: 'center' }}>
                <div className="step-circle" style={{ background: step.color, color: '#fff', margin: '0 auto 1.25rem' }}>{step.num}</div>
                <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.05rem', marginBottom: '.5rem' }}>{step.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '.875rem', lineHeight: 1.7 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Teaser ── */}
      <section style={{ background: '#7B2FBE', padding: '4rem 0', borderTop: '3px solid #1a1a2e', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>
            NDIS price guide 2024–25
          </h2>
          <p style={{ color: 'rgba(255,255,255,.8)', maxWidth: 560, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            All our services are priced within the NDIS price guide. Use our budget calculator to estimate your weekly and annual costs.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/ndis#calculator" className="btn-candy btn-candy--amber">Budget Calculator</Link>
            <Link href="/ndis#pricing"    className="btn-ghost-white">View Price Guide</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>Not sure which service is right for you?</h2>
          <p style={{ color: '#6b7280', maxWidth: 500, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Our team can walk you through your NDIS plan and recommend the best supports for your goals. Free, no obligation.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-candy">Talk to Us</Link>
            <Link href="/ndis"    className="btn-ghost">NDIS Info Hub</Link>
          </div>
        </div>
      </section>
    </>
  )
}
