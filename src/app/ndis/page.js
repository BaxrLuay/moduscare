import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import Tabs from '@/components/Tabs'
import Accordion from '@/components/Accordion'
import BudgetCalculator from '@/components/BudgetCalculator'

export const metadata = {
  title: 'NDIS Information Hub – Modus Care',
  description: 'Everything you need to know about the NDIS — plan types, pricing, funding, and how to get started.',
}

const PRICING_ROWS = [
  { support: 'Personal Care – Weekday',     cat: 'Core',              rate: '$67.56/hr',  note: 'Standard weekday rate' },
  { support: 'Personal Care – Evening',     cat: 'Core',              rate: '$74.44/hr',  note: 'After 8pm weekdays' },
  { support: 'Personal Care – Saturday',    cat: 'Core',              rate: '$95.07/hr',  note: 'All day Saturday' },
  { support: 'Personal Care – Sunday',      cat: 'Core',              rate: '$122.59/hr', note: 'All day Sunday' },
  { support: 'Personal Care – Public Hol.', cat: 'Core',             rate: '$150.10/hr', note: 'Public holidays' },
  { support: 'Support Coord. (Lvl 2)',      cat: 'Capacity Building', rate: '$100.14/hr', note: 'Registered coordinator' },
  { support: 'Sleepover Support',           cat: 'Core',              rate: '$286.56/night', note: 'Overnight (active hours extra)' },
  { support: 'Transport Assistance',        cat: 'Core',              rate: '$0.99/km',   note: 'Participant travel (worker vehicle)' },
  { support: 'Plan Management',             cat: 'Capacity Building', rate: '$104.45/hr', note: 'NDIS admin & invoicing' },
  { support: 'Early Childhood Supports',    cat: 'Capacity Building', rate: '$193.99/hr', note: 'For children under 9' },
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
    answer: 'Absolutely. One of the NDIS\'s core principles is participant choice and control. You can choose your provider and workers, change them at any time, and direct how your supports are delivered. Modus Care matches you with workers who suit your personality, goals, and scheduling needs.',
  },
  {
    question: 'What\'s the difference between plan management and self-management?',
    answer: 'Self-managed participants handle all invoicing and payments themselves. Plan-managed participants have a registered plan manager (like Modus Care) who processes invoices and payments on their behalf — giving you more choice of providers including unregistered ones, without the admin burden.',
  },
  {
    question: 'How long does it take to get NDIS funding approved?',
    answer: 'After submitting your access request, the NDIA has 21 days to make a decision. Once approved, your planning meeting is scheduled, and your plan is usually developed within a few weeks. Urgent situations can be fast-tracked. We can help you prepare your application and supporting evidence.',
  },
  {
    question: 'What if I\'m unhappy with my plan or a decision?',
    answer: 'You can request an internal review by the NDIA, and if still unsatisfied, escalate to the Administrative Appeals Tribunal (AAT). You can also contact the NDIS Quality and Safeguards Commission for complaints about providers. Modus Care can support you through review processes at no charge.',
  },
]

const participantContent = (
  <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
    <div>
      <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.5rem', marginBottom: '1rem' }}>
        For NDIS Participants
      </h3>
      <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
        If you have an NDIS plan, we can help you use your funding effectively. We offer supports across Core, Capital, and Capacity Building categories, with clear pricing within the NDIS price guide.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
        {['We work with all plan management types — agency, plan-managed, and self-managed', 'Free initial consultation to understand your plan and goals', 'We help you prepare for plan reviews with progress reports', 'Flexible support that adapts as your plan and goals change'].map(item => (
          <div key={item} className="check-row">
            <span className="check-icon">✓</span>
            <span style={{ fontSize: '.9rem' }}>{item}</span>
          </div>
        ))}
      </div>
      <Link href="/contact" className="btn-candy">Get Started</Link>
    </div>
    <div>
      <div style={{ borderRadius: 20, overflow: 'hidden', border: '3px solid #1a1a2e', boxShadow: '6px 6px 0 #FF6B9D' }}>
        <Image
          src="/brand_assets/people_with_backgrounds/white background.jpg"
          alt="NDIS participants"
          width={520}
          height={380}
          style={{ width: '100%', height: 380, objectFit: 'cover' }}
        />
      </div>
    </div>
  </div>
)

const coordinatorContent = (
  <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
    <div style={{ borderRadius: 20, overflow: 'hidden', border: '3px solid #1a1a2e', boxShadow: '6px 6px 0 #7B2FBE' }}>
      <Image
        src="/brand_assets/people_with_backgrounds/grey background.jpg"
        alt="Support coordinators"
        width={520}
        height={380}
        style={{ width: '100%', height: 380, objectFit: 'cover' }}
      />
    </div>
    <div>
      <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.5rem', marginBottom: '1rem' }}>
        For Support Coordinators
      </h3>
      <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
        We partner with support coordinators across Victoria to deliver exceptional support for their clients. Our responsive communication, detailed reporting, and flexible services make us a preferred provider for coordinators.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
        {['Fast onboarding — we can start within 48 hours for urgent cases', 'Service agreements issued same day', 'Monthly NDIS-compliant progress reports', 'Dedicated account manager for coordinator enquiries', 'We accept referrals via email, phone, or online form'].map(item => (
          <div key={item} className="check-row">
            <span className="check-icon">✓</span>
            <span style={{ fontSize: '.9rem' }}>{item}</span>
          </div>
        ))}
      </div>
      <Link href="/contact#referral" className="btn-candy btn-candy--accent">Make a Referral</Link>
    </div>
  </div>
)

export default function NDISPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{ background: '#1a1a2e', padding: '5rem 0 4rem', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="section-label" style={{ display: 'inline-flex', background: '#FFC947', borderColor: '#FFC947', marginBottom: '1.5rem' }}>
            🎯 NDIS Information Hub
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem,5vw,3.75rem)', marginBottom: '1.25rem' }}>
            Understanding the <span style={{ color: '#FFC947' }}>NDIS</span>
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: 620, margin: '0 auto', lineHeight: 1.7 }}>
            The NDIS can be complex. We break it down so you can focus on what matters — living the life you want. Find out how it works, what you're entitled to, and how Modus Care can help you get there.
          </p>
        </div>
      </section>

      {/* ── What is NDIS ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem', marginBottom: '4rem' }}>
            <ScrollReveal>
              <div className="section-label">What is the NDIS?</div>
              <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1.25rem' }}>
                Australia's national disability support scheme
              </h2>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                The National Disability Insurance Scheme (NDIS) is a government program that provides funding for Australians aged under 65 with permanent and significant disability. It replaces many previous state and territory-based disability services with a nationally consistent, participant-focused model.
              </p>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem' }}>
                Under the NDIS, you receive an individualised plan with funding you can use to purchase the supports you need — giving you choice and control over who supports you and how.
              </p>
              <Link href="/contact" className="btn-candy btn-candy--amber">Talk to Our Team</Link>
            </ScrollReveal>
            <div>
              <div className="grid-2" style={{ gap: '1rem' }}>
                {[
                  { icon: '🎯', color: '#FF6B9D', title: 'Individualised Plans', body: 'Each plan is unique to you — your goals, your needs, your life.' },
                  { icon: '🤝', color: '#7B2FBE', title: 'Choice & Control',     body: 'You decide who supports you, how, and when.' },
                  { icon: '📈', color: '#2EC4B6', title: 'Goals-Focused',        body: 'Funding is tied to what you want to achieve, not just what you need.' },
                  { icon: '🌏', color: '#FFC947', title: 'National Scheme',      body: 'Consistent, reliable support wherever you are in Australia.' },
                ].map(item => (
                  <div key={item.title} className="card" style={{ padding: '1.25rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                    <h4 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '.95rem', margin: '.5rem 0 .25rem', color: item.color }}>{item.title}</h4>
                    <p style={{ color: '#6b7280', fontSize: '.85rem', lineHeight: 1.6 }}>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Plan Types */}
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2rem)' }}>NDIS Plan Funding Categories</h2>
          </ScrollReveal>
          <div className="grid-3">
            {[
              { icon: '🌟', color: '#FF6B9D', title: 'Core Supports', items: ['Daily activities & personal care', 'Community participation', 'Consumables', 'Short term accommodation (STA)'] },
              { icon: '🏗️', color: '#7B2FBE', title: 'Capital Supports', items: ['Assistive technology', 'Home & vehicle modifications', 'Specialist Disability Accommodation (SDA)', 'SIL (some cases)'] },
              { icon: '📈', color: '#2EC4B6', title: 'Capacity Building', items: ['Support coordination', 'Therapeutic supports', 'Employment support', 'Improved daily living skills'] },
            ].map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 100} pop>
                <div className="card" style={{ borderTop: `4px solid ${cat.color}` }}>
                  <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{cat.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.1rem', color: cat.color, marginBottom: '.875rem' }}>{cat.title}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    {cat.items.map(item => (
                      <div key={item} className="check-row">
                        <span className="check-icon">✓</span>
                        <span style={{ fontSize: '.875rem' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Participants / Coordinators Tabs ── */}
      <section style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Who We Work With</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Support for participants and coordinators</h2>
          </div>
          <Tabs
            tabs={[
              { label: '👤 Participants & Families', content: participantContent },
              { label: '📋 Support Coordinators',    content: coordinatorContent },
            ]}
          />
        </div>
      </section>

      {/* ── How to Get Started ── */}
      <section className="dot-bg" style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Getting Started</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Your path to NDIS support</h2>
          </ScrollReveal>
          <div className="grid-4">
            {[
              { num: '01', color: '#FF6B9D', title: 'Check Eligibility',    body: 'Visit ndis.gov.au or call 1800 800 110 to start your access request. We can help you prepare supporting documentation.' },
              { num: '02', color: '#FFC947', title: 'Planning Meeting',     body: 'Meet with an NDIA planner who will develop your individualised plan based on your goals and support needs.' },
              { num: '03', color: '#7B2FBE', title: 'Choose Your Supports', body: 'Your plan is approved and funded. Contact Modus Care for a free consultation about which services suit your plan.' },
              { num: '04', color: '#2EC4B6', title: 'Start Your Supports',  body: 'We set up your service agreement, match you with workers, and support begins — usually within 1 week of first contact.' },
            ].map(step => (
              <ScrollReveal key={step.num}>
                <div style={{ textAlign: 'center' }}>
                  <div className="step-circle" style={{ background: step.color, color: '#fff', margin: '0 auto 1.25rem' }}>{step.num}</div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.05rem', marginBottom: '.5rem' }}>{step.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '.875rem', lineHeight: 1.7 }}>{step.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Table ── */}
      <section id="pricing" style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Price Guide 2024–25</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>NDIS Support Rates</h2>
            <p style={{ color: '#6b7280', marginTop: '.75rem', maxWidth: 560, margin: '.75rem auto 0' }}>
              All rates are within the current NDIS Price Arrangement. Actual rates depend on your plan and location.
            </p>
          </ScrollReveal>
          <div style={{ border: '2px solid #1a1a2e', borderRadius: 16, overflow: 'hidden', boxShadow: '5px 5px 0 #1a1a2e' }}>
            <table className="price-table">
              <thead>
                <tr>
                  <th>Support Type</th>
                  <th>Category</th>
                  <th>Rate</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map(row => (
                  <tr key={row.support}>
                    <td style={{ fontWeight: 600, fontSize: '.9rem' }}>{row.support}</td>
                    <td>
                      <span className="badge" style={{ fontSize: '.65rem', background: row.cat === 'Core' ? 'rgba(255,107,157,.1)' : 'rgba(46,196,182,.1)', borderColor: row.cat === 'Core' ? '#FF6B9D' : '#2EC4B6', color: row.cat === 'Core' ? '#FF6B9D' : '#2EC4B6' }}>
                        {row.cat}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, color: '#7B2FBE' }}>{row.rate}</td>
                    <td style={{ color: '#6b7280', fontSize: '.85rem' }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ color: '#6b7280', fontSize: '.8rem', marginTop: '1rem', textAlign: 'center' }}>
            * Rates as per NDIS Price Arrangement and Price Limits 2024–25. Subject to change. GST-free.
          </p>
        </div>
      </section>

      {/* ── Budget Calculator ── */}
      <section id="calculator" className="dot-bg" style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Budget Calculator</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Estimate your support costs</h2>
            <p style={{ color: '#6b7280', marginTop: '.75rem', maxWidth: 500, margin: '.75rem auto 0' }}>
              Use our calculator to estimate weekly and annual costs based on current NDIS pricing.
            </p>
          </ScrollReveal>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div className="card sh-vi" style={{ padding: '2rem' }}>
              <BudgetCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>FAQ</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Common NDIS questions</h2>
          </ScrollReveal>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <Accordion items={FAQ.map(item => ({ title: item.question, content: <p style={{ color: '#4b5563', lineHeight: 1.8 }}>{item.answer}</p> }))} />
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Still have questions?</p>
            <Link href="/contact" className="btn-candy">Ask Our Team</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#1a1a2e', padding: '4rem 0', borderTop: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>
            Ready to start your NDIS journey?
          </h2>
          <p style={{ color: '#9ca3af', maxWidth: 520, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Our team is ready to help you understand your plan, choose the right supports, and begin living the life you choose.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-candy">Get in Touch</Link>
            <Link href="/services" className="btn-ghost-white">View All Services</Link>
          </div>
        </div>
      </section>
    </>
  )
}
