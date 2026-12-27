import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Tabs from '@/components/Tabs'
import Icon from '@/components/Icon'
import MapLink from '@/components/MapLink'
import PageHero from '@/components/PageHero'
import { MC, TEL_HREF, MAIL_HREF } from '@/data/contact'
import { GeneralEnquiryForm, CallbackForm, FeedbackForm, ComplaintForm } from '@/components/ContactForm'

export const metadata = {
  title: 'Contact Us – Modus Care',
  description: 'Get in touch with Modus Care. Make a referral, book a callback, or send a general enquiry.',
}

const CONTACT_METHODS = [
  { icon: 'phone', title: 'Call us',  sub: 'Mon–Fri, 9am to 5pm',         value: MC.phone, href: TEL_HREF },
  { icon: 'mail',  title: 'Email us', sub: 'We reply within 1 business day', value: MC.email, href: MAIL_HREF },
  { icon: 'pin',   title: 'Visit us', sub: 'By appointment only',    value: MC.address, maps: true },
]

const OFFICE_DETAILS = [
  { icon: 'pin',   label: 'Address',      value: MC.address, map: true },
  { icon: 'phone', label: 'Phone',        value: MC.phone, href: TEL_HREF },
  { icon: 'mail',  label: 'Email',        value: MC.email, href: MAIL_HREF },
  { icon: 'clock', label: 'Office hours', value: MC.hours },
  { icon: 'users', label: 'After hours',  value: 'Support workers available 24/7' },
]

export default function ContactPage() {
  const formTabs = [
    { label: 'General enquiry',  hash: 'enquiry',  content: <GeneralEnquiryForm /> },
    { label: 'Request callback', hash: 'callback', content: <CallbackForm /> },
  ]

  return (
    <>
      <PageHero
        crumb="Contact"
        title="We'd love to hear from you"
        lede="Whether you're a new participant, a family member, or a support coordinator, reach out for a free, no-obligation conversation."
        tone="lime"
        image={{
          src: '/photos/cutouts/man-delighted.webp',
          alt: 'A man laughing with both hands on his cheeks',
          width: 855, height: 1100, crop: true,
        }}
      />

      {/* ── Contact methods utility bar ── */}
      <section className="band--tight">
        <div className="wrap">
          <div className="card contact-bar">
            {CONTACT_METHODS.map(m => {
              const inner = (
                <>
                  <span className="svc-tile" style={{ marginBottom: 0, minWidth: 46 }}>
                    <Icon name={m.icon} size={20} />
                  </span>
                  <span>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem' }}>
                      {m.title}
                    </span>
                    <span className="text-soft" style={{ display: 'block', fontSize: '.85rem', marginBottom: '.2rem' }}>{m.sub}</span>
                    <span style={{ display: 'block', fontWeight: 600, fontSize: '.92rem', color: 'var(--color-teal-deep)' }}>{m.value}</span>
                  </span>
                </>
              )
              return m.maps
                ? <MapLink key={m.title} address={m.value} className="contact-method">{inner}</MapLink>
                : <a key={m.title} href={m.href} className="contact-method">{inner}</a>
            })}
          </div>
        </div>
      </section>

      {/* ── Forms ── */}
      <section className="band" style={{ paddingTop: '2rem' }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          {['enquiry', 'callback'].map(id => (
            <span key={id} id={id} aria-hidden="true" />
          ))}
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Send us a message</h2>
            <p className="text-soft" style={{ maxWidth: '52ch', margin: 0 }}>
              Ask us anything, or pick a time for a call. Referring someone, or yourself?{' '}
              <Link href="/referral" className="text-link">Use the referral form</Link>.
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
                  <strong style={{ color: 'var(--color-ink)' }}>NDIS Quality and Safeguards Commission</strong> on{' '}
                  <a href="tel:1800035544" className="text-link">1800 035 544</a> or visit{' '}
                  <a href="https://www.ndiscommission.gov.au" className="text-link">ndiscommission.gov.au</a>.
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
              <dl className="office-list">
                {OFFICE_DETAILS.map(item => (
                  <div key={item.label} className="office-item">
                    <span className="office-icon" aria-hidden="true">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <div>
                      <dt className="office-label">{item.label}</dt>
                      <dd>
                        {item.map
                          ? <MapLink address={item.value} className="text-link" />
                          : item.href
                            ? <a href={item.href} className="text-link">{item.value}</a>
                            : item.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="visit-card">
              <div className="photo-round visit-photo">
                <Image
                  src="/photos/suburb-aerial-hd.jpg"
                  alt="Aerial view of tree-lined suburban streets and rooftops"
                  width={1800}
                  height={2400}
                  quality={85}
                  sizes="(max-width: 880px) 90vw, 480px"
                />
              </div>
              <figcaption className="visit-caption">
                <Icon name="pin" size={20} />
                <span>
                  <MapLink address={MC.address} className="text-link" />
                  <span className="text-soft" style={{ display: 'block', fontSize: '.9rem', marginTop: '.2rem' }}>
                    Visits are by appointment. The address opens directions in your maps app.
                  </span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  )
}
