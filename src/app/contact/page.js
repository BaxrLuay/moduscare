import { Suspense } from 'react'
import Tabs from '@/components/Tabs'
import Icon from '@/components/Icon'
import { GeneralEnquiryForm, ReferralForm, SILRequestForm, CallbackForm, FeedbackForm, ComplaintForm } from '@/components/ContactForm'

export const metadata = {
  title: 'Contact Us – Modus Care',
  description: 'Get in touch with Modus Care. Make a referral, book a callback, or send a general enquiry.',
}

const MC = {
  phone:   '0450 995 102',
  email:   'info@moduscare.com.au',
  address: '16 Mombassa Drive, Wollert VIC 3750',
}

const CONTACT_METHODS = [
  { icon: 'phone', title: 'Call us',  sub: 'Mon–Fri 9am–5pm',        value: MC.phone,   href: `tel:${MC.phone.replace(/\s/g, '')}` },
  { icon: 'mail',  title: 'Email us', sub: 'We reply within 24 hrs', value: MC.email,   href: `mailto:${MC.email}` },
  { icon: 'pin',   title: 'Visit us', sub: 'By appointment only',    value: MC.address, href: '#location' },
]

const OFFICE_DETAILS = [
  { icon: 'pin',   label: 'Address',      value: MC.address },
  { icon: 'phone', label: 'Phone',        value: MC.phone },
  { icon: 'mail',  label: 'Email',        value: MC.email },
  { icon: 'clock', label: 'Office hours', value: 'Monday – Friday, 9:00am – 5:00pm' },
  { icon: 'alert', label: 'After hours',  value: 'Support workers available 24/7' },
]

export default function ContactPage() {
  const formTabs = [
    { label: 'General enquiry',  hash: 'enquiry',  content: <GeneralEnquiryForm /> },
    { label: 'Make a referral',  hash: 'referral', content: <ReferralForm /> },
    { label: 'SIL request',      hash: 'sil',      content: <SILRequestForm /> },
    { label: 'Request callback', hash: 'callback', content: <CallbackForm /> },
  ]

  return (
    <>
      {/* ── Page hero ── */}
      <section className="band--ink" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <div className="wrap">
          <p className="kicker" style={{ marginBottom: '.75rem' }}>Get in touch</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', marginBottom: '1rem', maxWidth: '18ch' }}>
            We'd love to hear from you
          </h1>
          <p className="text-soft" style={{ fontSize: '1.1rem', maxWidth: '56ch', margin: 0, lineHeight: 1.7 }}>
            Whether you're a new participant, a family member, or a support coordinator, reach out
            for a free, no-obligation conversation. We're here to help.
          </p>
        </div>
      </section>

      {/* ── Contact methods utility bar ── */}
      <section className="band--tight">
        <div className="wrap">
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', padding: '1.75rem 2rem' }}>
            {CONTACT_METHODS.map(m => (
              <a key={m.title} href={m.href} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', minWidth: 240, flex: 1 }}>
                <span className="svc-tile" style={{ marginBottom: 0, minWidth: 46 }}>
                  <Icon name={m.icon} size={20} />
                </span>
                <span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem' }}>
                    {m.title}
                  </span>
                  <span className="text-soft" style={{ display: 'block', fontSize: '.8rem', marginBottom: '.2rem' }}>{m.sub}</span>
                  <span style={{ display: 'block', fontWeight: 600, fontSize: '.92rem', color: 'var(--color-teal-deep)' }}>{m.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Forms ── */}
      <section className="band" style={{ paddingTop: '2rem' }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          {['enquiry', 'referral', 'sil', 'callback'].map(id => (
            <span key={id} id={id} aria-hidden="true" />
          ))}
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Send us a message</h2>
            <p className="text-soft" style={{ maxWidth: '52ch', margin: 0 }}>
              Choose the form that fits, and we'll route it to the right person.
            </p>
          </div>
          <Suspense fallback={null}>
            <Tabs tabs={formTabs} paramKey="form" />
          </Suspense>
        </div>
      </section>

      {/* ── Feedback & complaints ── */}
      <section id="feedback" className="band band--cloud">
        <div className="wrap">
          <div style={{ marginBottom: '2.5rem', maxWidth: 620 }}>
            <h2 style={{ marginBottom: '.5rem' }}>Your voice matters</h2>
            <p className="text-soft" style={{ lineHeight: 1.7, margin: 0 }}>
              We take all feedback seriously. Complaints help us improve and are handled
              confidentially within 5 business days.
            </p>
          </div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h3 style={{ marginBottom: '1.25rem' }}>Leave feedback</h3>
              <FeedbackForm />
            </div>
            <div>
              <h3 style={{ marginBottom: '1.25rem' }}>Lodge a complaint</h3>
              <ComplaintForm />
              <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'var(--color-surface)', borderRadius: 14, border: '1px solid var(--color-mist)' }}>
                <p style={{ fontSize: '.87rem', lineHeight: 1.7, margin: 0 }} className="text-soft">
                  <strong style={{ color: 'var(--color-ink)' }}>External complaints:</strong> You can also contact the{' '}
                  <strong style={{ color: 'var(--color-ink)' }}>NDIS Quality and Safeguards Commission</strong> on
                  1800 035 544 or visit ndiscommission.gov.au.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Office ── */}
      <section id="location" className="band">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>
                Visit us in <span style={{ color: 'var(--color-teal)' }}>Wollert, VIC</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {OFFICE_DETAILS.map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{
                      width: 40, height: 40, minWidth: 40, borderRadius: 12,
                      border: '1.5px solid var(--color-teal)', color: 'var(--color-teal-deep)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon name={item.icon} size={18} />
                    </span>
                    <div>
                      <div className="text-soft" style={{ fontSize: '.78rem', textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: '.95rem', marginTop: '.15rem' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{
              minHeight: 340, borderRadius: '180px 180px 22px 22px',
              background: 'var(--color-cloud)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '.75rem', padding: '2rem', textAlign: 'center',
            }}>
              <Icon name="pin" size={34} className="text-soft" />
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, margin: 0 }}>
                {MC.address}
              </p>
              <p className="text-soft" style={{ fontSize: '.85rem', margin: 0 }}>
                Map coming soon. Directions provided when you book a visit.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
