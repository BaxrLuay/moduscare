import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import Tabs from '@/components/Tabs'
import Accordion from '@/components/Accordion'
import BudgetCalculator from '@/components/BudgetCalculator'
import Icon from '@/components/Icon'
import Dots from '@/components/Dots'

export const metadata = {
  title: 'NDIS Information Hub – Modus Care',
  description: 'Everything you need to know about the NDIS — plan types, pricing, funding, and how to get started.',
}

const PRICING_ROWS = [
  { support: 'Personal Care – Weekday',     cat: 'Core',              rate: '$67.56/hr',     note: 'Standard weekday rate' },
  { support: 'Personal Care – Evening',     cat: 'Core',              rate: '$74.44/hr',     note: 'After 8pm weekdays' },
  { support: 'Personal Care – Saturday',    cat: 'Core',              rate: '$95.07/hr',     note: 'All day Saturday' },
  { support: 'Personal Care – Sunday',      cat: 'Core',              rate: '$122.59/hr',    note: 'All day Sunday' },
  { support: 'Personal Care – Public Hol.', cat: 'Core',              rate: '$150.10/hr',    note: 'Public holidays' },
  { support: 'Support Coord. (Lvl 2)',      cat: 'Capacity Building', rate: '$100.14/hr',    note: 'Registered coordinator' },
  { support: 'Sleepover Support',           cat: 'Core',              rate: '$286.56/night', note: 'Overnight (active hours extra)' },
  { support: 'Transport Assistance',        cat: 'Core',              rate: '$0.99/km',      note: 'Participant travel (worker vehicle)' },
  { support: 'Plan Management',             cat: 'Capacity Building', rate: '$104.45/hr',    note: 'NDIS admin & invoicing' },
  { support: 'Early Childhood Supports',    cat: 'Capacity Building', rate: '$193.99/hr',    note: 'For children under 9' },
]

const FAQ = [
  {
    question: 'What is the NDIS and who is eligible?',
    answer: 'The National Disability Insurance Scheme (NDIS) provides funding for Australians under 65 with permanent and significant disability. Eligibility is assessed by the NDIA based on your functional impairment and support needs. You can apply directly at ndis.gov.au or call 1800 800 110.',
  },
  {
    question: 'How does NDIS funding work?',
    answer: 'Your NDIS plan contains three funding categories: Core Supports (daily activities), Capital Supports (equipment, home mods, SDA), and Capacity Building (skill development, therapy, coordination). Funds in each category can only be spent on supports in that category. Your plan is reviewed annually or when your needs change.',
  },
  {
    question: 'Can I choose my own support workers?',
    answer: "Absolutely. One of the NDIS's core principles is participant choice and control. You can choose your provider and workers, change them at any time, and direct how your supports are delivered. Modus Care matches you with workers who suit your personality, goals, and scheduling needs.",
  },
  {
    question: "What's the difference between plan management and self-management?",
    answer: 'Self-managed participants handle all invoicing and payments themselves. Plan-managed participants have a registered plan manager (like Modus Care) who processes invoices and payments on their behalf, giving you more choice of providers including unregistered ones, without the admin burden.',
  },
  {
    question: 'How long does it take to get NDIS funding approved?',
    answer: 'After submitting your access request, the NDIA has 21 days to make a decision. Once approved, your planning meeting is scheduled, and your plan is usually developed within a few weeks. Urgent situations can be fast-tracked. We can help you prepare your application and supporting evidence.',
  },
  {
    question: "What if I'm unhappy with my plan or a decision?",
    answer: 'You can request an internal review by the NDIA, and if still unsatisfied, escalate to the Administrative Appeals Tribunal (AAT). You can also contact the NDIS Quality and Safeguards Commission for complaints about providers. Modus Care can support you through review processes at no charge.',
  },
]

const PRINCIPLES = [
  { icon: 'target',    title: 'Individualised Plans', body: 'Each plan is unique to you: your goals, your needs, your life.',            style: { background: 'var(--color-cloud)' } },
  { icon: 'handshake', title: 'Choice & Control',     body: 'You decide who supports you, how, and when.',                               style: { background: 'var(--color-gold-soft)' } },
  { icon: 'plan-mgmt', title: 'Goals-Focused',        body: 'Funding is tied to what you want to achieve, not just what you need.',      style: { background: 'var(--color-surface)', border: '1px solid var(--color-mist)' } },
  { icon: 'globe',     title: 'National Scheme',      body: 'Consistent, reliable support wherever you are in Australia.',               style: { background: 'var(--color-cloud)' } },
]

const FUNDING_CATEGORIES = [
  { title: 'Core Supports',     rule: 'var(--color-teal)', color: 'var(--color-teal-deep)', items: ['Daily activities & personal care', 'Community participation', 'Consumables', 'Short term accommodation (STA)'] },
  { title: 'Capital Supports',  rule: 'var(--color-gold)', color: 'var(--color-ink)',       items: ['Assistive technology', 'Home & vehicle modifications', 'Specialist Disability Accommodation (SDA)', 'SIL (some cases)'] },
  { title: 'Capacity Building', rule: 'var(--color-leaf)', color: 'var(--color-leaf-deep)', items: ['Support coordination', 'Therapeutic supports', 'Employment support', 'Improved daily living skills'] },
]

const START_STEPS = [
  { num: '01', title: 'Check eligibility',    body: 'Visit ndis.gov.au or call 1800 800 110 to start your access request. We can help you prepare supporting documentation.' },
  { num: '02', title: 'Planning meeting',     body: 'Meet with an NDIA planner who will develop your individualised plan based on your goals and support needs.' },
  { num: '03', title: 'Choose your supports', body: 'Your plan is approved and funded. Contact Modus Care for a free consultation about which services suit your plan.' },
  { num: '04', title: 'Start your supports',  body: 'We set up your service agreement, match you with workers, and support begins, usually within 1 week of first contact.' },
]

const participantContent = (
  <div className="split">
    <div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>For NDIS participants</h3>
      <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
        If you have an NDIS plan, we can help you use your funding effectively. We offer supports
        across Core, Capital, and Capacity Building categories, with clear pricing within the
        NDIS price guide.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
        {[
          'We work with all plan management types: agency, plan-managed, and self-managed',
          'Free initial consultation to understand your plan and goals',
          'We help you prepare for plan reviews with progress reports',
          'Flexible support that adapts as your plan and goals change',
        ].map(item => (
          <div key={item} className="check-row">
            <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
            <span style={{ fontSize: '.92rem' }}>{item}</span>
          </div>
        ))}
      </div>
      <Link href="/contact" className="btn">Get started</Link>
    </div>
    <div className="arch--low" style={{ aspectRatio: '10 / 7.5' }}>
      <Image
        src="/brand_assets/people_with_backgrounds/white background.jpg"
        alt="NDIS participant meeting their Modus Care support worker"
        width={520}
        height={380}
        style={{ objectPosition: 'center 18%' }}
      />
    </div>
  </div>
)

const coordinatorContent = (
  <div className="split">
    <div className="arch--low" style={{ aspectRatio: '10 / 7.5' }}>
      <Image
        src="/brand_assets/people_with_backgrounds/grey background.jpg"
        alt="Support coordinator partnering with Modus Care"
        width={520}
        height={380}
        style={{ objectPosition: 'center 18%' }}
      />
    </div>
    <div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>For support coordinators</h3>
      <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
        We partner with support coordinators across Victoria to deliver exceptional support for
        their clients. Our responsive communication, detailed reporting, and flexible services
        make us a preferred provider for coordinators.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
        {[
          'Fast onboarding: we can start within 48 hours for urgent cases',
          'Service agreements issued same day',
          'Monthly NDIS-compliant progress reports',
          'Dedicated account manager for coordinator enquiries',
          'We accept referrals via email, phone, or online form',
        ].map(item => (
          <div key={item} className="check-row">
            <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
            <span style={{ fontSize: '.92rem' }}>{item}</span>
          </div>
        ))}
      </div>
      <Link href="/contact?form=referral#referral" className="btn">Make a referral</Link>
    </div>
  </div>
)

export default function NDISPage() {
  return (
    <>
      {/* ── Page hero ── */}
      <section className="band--ink" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <div className="wrap">
          <p className="kicker" style={{ marginBottom: '.75rem' }}>NDIS information hub</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', marginBottom: '1rem', maxWidth: '16ch' }}>
            Understanding the NDIS
          </h1>
          <p className="text-soft" style={{ fontSize: '1.1rem', maxWidth: '60ch', margin: 0, lineHeight: 1.7 }}>
            The NDIS can be complex. We break it down so you can focus on what matters: living
            the life you want. Find out how it works, what you're entitled to, and how Modus Care
            can help you get there.
          </p>
        </div>
      </section>

      {/* ── What is the NDIS ── */}
      <section className="band">
        <div className="wrap">
          <div className="split" style={{ marginBottom: '4.5rem' }}>
            <ScrollReveal>
              <h2 style={{ marginBottom: '1.25rem' }}>
                Australia's national disability support scheme
              </h2>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                The National Disability Insurance Scheme (NDIS) is a government program that provides
                funding for Australians aged under 65 with permanent and significant disability. It
                replaces many previous state and territory-based disability services with a nationally
                consistent, participant-focused model.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '2rem' }}>
                Under the NDIS, you receive an individualised plan with funding you can use to purchase
                the supports you need, giving you choice and control over who supports you and how.
              </p>
              <Link href="/contact" className="btn">Talk to our team</Link>
            </ScrollReveal>
            <div className="grid-2" style={{ gap: '1rem', alignItems: 'stretch' }}>
              {PRINCIPLES.map(item => (
                <div key={item.title} style={{ ...item.style, borderRadius: 18, padding: '1.4rem' }}>
                  <Icon name={item.icon} size={24} className="text-soft" />
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: '.6rem 0 .3rem' }}>
                    {item.title}
                  </h4>
                  <p className="text-soft" style={{ fontSize: '.88rem', lineHeight: 1.6, margin: 0 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Funding categories */}
          <ScrollReveal style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', margin: 0 }}>NDIS plan funding categories</h2>
          </ScrollReveal>
          <div className="grid-3" style={{ gap: '2.5rem' }}>
            {FUNDING_CATEGORIES.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 100}>
                <div style={{ borderTop: `3px solid ${cat.rule}`, paddingTop: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.15rem', color: cat.color, marginBottom: '1rem' }}>{cat.title}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '.55rem' }}>
                    {cat.items.map(item => (
                      <div key={item} className="check-row">
                        <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
                        <span style={{ fontSize: '.9rem' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Getting started ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Your path to NDIS support</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Four steps from first enquiry to your first supported day.
            </p>
          </ScrollReveal>
          <div className="journey">
            <svg className="journey-connector" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M27 30 C 113 6, 199 54, 285 30 S 456 6, 542 30 S 714 54, 800 30 S 942 12, 992 30"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeDasharray="1 8" strokeLinecap="round"
              />
            </svg>
            {START_STEPS.map(step => (
              <div key={step.num}>
                <div className="journey-num">{step.num}</div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '.5rem' }}>{step.title}</h3>
                <p className="text-soft" style={{ fontSize: '.9rem', maxWidth: '30ch', margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing + calculator feature ── */}
      <section id="pricing" className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>NDIS support rates</h2>
            <p className="text-soft" style={{ maxWidth: '56ch', margin: 0 }}>
              All rates are within the current NDIS Price Arrangement. Actual rates depend on your
              plan and location.
            </p>
          </ScrollReveal>

          <div className="split split--uneven" style={{ alignItems: 'start' }}>
            <div>
              <div className="table-scroll">
                <table className="price-table">
                  <thead>
                    <tr>
                      <th>Support type</th>
                      <th>Category</th>
                      <th>Rate</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_ROWS.map(row => (
                      <tr key={row.support}>
                        <td style={{ fontWeight: 600 }}>{row.support}</td>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', whiteSpace: 'nowrap', fontSize: '.85rem' }}>
                            <span aria-hidden="true" style={{
                              width: 8, height: 8, borderRadius: 999,
                              background: row.cat === 'Core' ? 'var(--color-teal)' : 'var(--color-leaf)',
                            }} />
                            {row.cat}
                          </span>
                        </td>
                        <td className="price-rate">{row.rate}</td>
                        <td className="text-soft" style={{ fontSize: '.85rem' }}>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-soft" style={{ fontSize: '.8rem', marginTop: '1rem' }}>
                * Rates as per NDIS Price Arrangement and Price Limits 2024–25. Subject to change. GST-free.
              </p>
            </div>

            <div id="calculator" className="card" style={{ padding: '2rem' }}>
              <div className="kicker" style={{ marginBottom: '.5rem' }}><Dots /> Budget calculator</div>
              <h3 style={{ marginBottom: '.4rem' }}>Estimate your support costs</h3>
              <p className="text-soft" style={{ fontSize: '.92rem', marginBottom: '1.5rem' }}>
                Weekly and annual estimates based on current NDIS pricing.
              </p>
              <BudgetCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* ── Participants / coordinators ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Support for participants and coordinators</h2>
            <p className="text-soft" style={{ maxWidth: '52ch', margin: 0 }}>
              Two audiences, one standard of care.
            </p>
          </div>
          {['participants', 'coordinators'].map(id => (
            <span key={id} id={id} aria-hidden="true" />
          ))}
          <Suspense fallback={null}>
            <Tabs
              paramKey="tab"
              tabs={[
                { label: 'Participants & families', hash: 'participants', content: participantContent },
                { label: 'Support coordinators',    hash: 'coordinators', content: coordinatorContent },
              ]}
            />
          </Suspense>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="band">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <ScrollReveal style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ margin: 0 }}>Common NDIS questions</h2>
          </ScrollReveal>
          <Accordion items={FAQ.map(item => ({
            title: item.question,
            content: <p className="text-soft" style={{ lineHeight: 1.8, margin: 0 }}>{item.answer}</p>,
          }))} />
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <p className="text-soft" style={{ marginBottom: '1rem' }}>Still have questions?</p>
            <Link href="/contact" className="btn">Ask our team</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band band--teal">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Ready to start your NDIS journey?</h2>
          <p className="text-soft" style={{ maxWidth: '52ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Our team is ready to help you understand your plan, choose the right supports, and
            begin living the life you choose.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn--gold">Get in touch</Link>
            <Link href="/services" className="btn btn--ondark">View all services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
