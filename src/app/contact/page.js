import Link from 'next/link'
import Tabs from '@/components/Tabs'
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

const QUICK_CARDS = [
  { icon: '📞', color: '#FF6B9D', title: 'Call Us',       sub: 'Mon–Fri 9am–5pm', value: MC.phone,  href: `tel:${MC.phone.replace(/\s/g,'')}`, cta: 'Call Now' },
  { icon: '✉️', color: '#7B2FBE', title: 'Email Us',      sub: 'We reply within 24 hrs', value: MC.email, href: `mailto:${MC.email}`, cta: 'Send Email' },
  { icon: '📍', color: '#2EC4B6', title: 'Visit Us',      sub: 'By appointment only', value: MC.address, href: '#location', cta: 'Get Directions' },
]

export default function ContactPage() {
  const formTabs = [
    { label: '💬 General Enquiry', content: <GeneralEnquiryForm /> },
    { label: '📋 Make a Referral', content: <ReferralForm /> },
    { label: '🏠 SIL Request',     content: <SILRequestForm /> },
    { label: '📞 Request Callback',content: <CallbackForm /> },
  ]

  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{ background: '#1a1a2e', padding: '5rem 0 4rem', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="section-label" style={{ display: 'inline-flex', background: '#2EC4B6', color: '#fff', borderColor: '#2EC4B6', marginBottom: '1.5rem' }}>
            Get in Touch
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem,5vw,3.75rem)', marginBottom: '1.25rem' }}>
            We'd love to <span style={{ color: '#FFC947' }}>hear from you</span>
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
            Whether you're a new participant, a family member, or a support coordinator — reach out for a free, no-obligation conversation. We're here to help.
          </p>
        </div>
      </section>

      {/* ── Quick Contact Cards ── */}
      <section style={{ padding: '3rem 0', background: '#fff', borderBottom: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div className="grid-3">
            {QUICK_CARDS.map(card => (
              <a
                key={card.title}
                href={card.href}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{ textAlign: 'center', borderTop: `4px solid ${card.color}`, cursor: 'pointer' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '.75rem' }}>{card.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.1rem', marginBottom: '.25rem' }}>{card.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '.8rem', marginBottom: '.75rem' }}>{card.sub}</p>
                  <p style={{ fontWeight: 600, fontSize: '.9rem', color: card.color, marginBottom: '1rem', wordBreak: 'break-all' }}>{card.value}</p>
                  <span className="btn-candy" style={{ fontSize: '.85rem', padding: '.5rem 1.25rem', background: card.color }}>{card.cta}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tabbed Forms ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Send Us a Message</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Choose how you'd like to contact us</h2>
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div className="card sh">
              <Tabs tabs={formTabs} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Feedback & Complaints ── */}
      <section id="feedback" style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Feedback & Complaints</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Your voice matters</h2>
            <p style={{ color: '#6b7280', maxWidth: 520, margin: '.75rem auto 0', lineHeight: 1.7 }}>
              We take all feedback seriously. Complaints help us improve and are handled confidentially within 5 business days.
            </p>
          </div>
          <div className="grid-2" style={{ gap: '2rem', maxWidth: 900, margin: '0 auto' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '1.5rem', background: '#2EC4B6', color: '#fff', borderColor: '#2EC4B6' }}>Leave Feedback</div>
              <FeedbackForm />
            </div>
            <div>
              <div className="section-label" style={{ marginBottom: '1.5rem', background: '#FF6B9D', color: '#fff', borderColor: '#FF6B9D' }}>Lodge a Complaint</div>
              <ComplaintForm />
              <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: '#f9fafb', borderRadius: 12, border: '1px solid #e5e7eb' }}>
                <p style={{ fontSize: '.85rem', color: '#6b7280', lineHeight: 1.7 }}>
                  <strong style={{ color: '#1a1a2e' }}>External complaints:</strong> You can also contact the{' '}
                  <strong>NDIS Quality and Safeguards Commission</strong> on 1800 035 544 or visit <em>ndiscommission.gov.au</em>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Office Location ── */}
      <section id="location" style={{ background: '#1a1a2e', padding: '5rem 0', borderTop: '3px solid #1a1a2e' }}>
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div>
              <div className="section-label" style={{ background: '#FFC947', borderColor: '#FFC947', marginBottom: '1.5rem' }}>
                📍 Our Office
              </div>
              <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1.5rem' }}>
                Visit us in <span style={{ color: '#FFC947' }}>Wollert, VIC</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { icon: '📍', label: 'Address',    value: MC.address },
                  { icon: '📞', label: 'Phone',      value: MC.phone },
                  { icon: '✉️', label: 'Email',      value: MC.email },
                  { icon: '🕐', label: 'Office Hours', value: 'Monday – Friday, 9:00am – 5:00pm' },
                  { icon: '🚨', label: 'After Hours', value: 'Support workers available 24/7' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(255,201,71,.15)', border: '2px solid #FFC947', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', minWidth: 40 }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ color: '#6b7280', fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.06em', fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700 }}>{item.label}</div>
                      <div style={{ color: '#fff', fontSize: '.95rem', marginTop: '.1rem' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div
                className="img-placeholder"
                style={{ height: 380, borderRadius: 20, border: '3px solid #FFC947', boxShadow: '6px 6px 0 #FFC947' }}
              >
                <span>📍 Map Placeholder – Wollert VIC 3750</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
