import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import Dots from './Dots'

const MC = {
  phone:   '0450 995 102',
  email:   'info@moduscare.com.au',
  address: '16 Mombassa Drive, Wollert VIC 3750',
  abn:     '15 696 570 733',
}

const SERVICE_LINKS = [
  ['/services?cat=daily#daily',         'Daily Living Support'],
  ['/services?cat=accommodation#accommodation', 'SIL & Accommodation'],
  ['/services?cat=community#community',     'Community Access'],
  ['/services?cat=coordination#coordination',  'Support Coordination'],
  ['/services?cat=therapeutic#therapeutic',   'Therapeutic Supports'],
]

const QUICK_LINKS = [
  ['/about',           'About Us'],
  ['/ndis',            'NDIS Information'],
  ['/contact',         'Contact Us'],
  ['/careers',         'Careers'],
  ['/contact?form=referral#referral','Make a Referral'],
]

const SOCIALS = [
  ['https://instagram.com', 'instagram', 'Modus Care on Instagram'],
  ['https://facebook.com',  'facebook',  'Modus Care on Facebook'],
  ['https://linkedin.com',  'linkedin',  'Modus Care on LinkedIn'],
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="band--ink" style={{ paddingBlock: '4rem 2rem', borderTop: '1px solid oklch(100% 0 0 / .14)' }}>
      <div className="wrap">

        <div className="grid-4" style={{ marginBottom: '3rem', gap: '2.5rem' }}>

          {/* Brand */}
          <div>
            <Image
              src="/brand_assets/Modus Care Logo.png"
              alt="Modus Care"
              width={140}
              height={44}
              style={{ height: 44, width: 'auto', objectFit: 'contain', marginBottom: '1rem', filter: 'brightness(0) invert(1)' }}
            />
            <p className="text-soft" style={{ fontSize: '.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>
              Person-centred NDIS support services helping participants live their best lives across Victoria.
            </p>
            <Dots className="footer-dots" />
            <p className="text-soft" style={{ fontSize: '.8rem', marginTop: '1rem', marginBottom: 0 }}>ABN: {MC.abn}</p>
            <p className="text-soft" style={{ fontSize: '.8rem', marginTop: '.25rem', marginBottom: 0 }}>Registered NDIS Provider</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-heading">Services</h4>
            {SERVICE_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer-heading">Quick links</h4>
            {QUICK_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Contact us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', fontSize: '.9rem' }}>
              <a href={`tel:${MC.phone.replace(/\s/g, '')}`} className="footer-link" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: 0 }}>
                <Icon name="phone" size={16} /> {MC.phone}
              </a>
              <a href={`mailto:${MC.email}`} className="footer-link" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: 0 }}>
                <Icon name="mail" size={16} /> {MC.email}
              </a>
              <span className="footer-link" style={{ display: 'flex', alignItems: 'flex-start', gap: '.6rem', marginBottom: 0, cursor: 'default' }}>
                <Icon name="pin" size={16} /> {MC.address}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '1.25rem' }}>
              {SOCIALS.map(([href, icon, label]) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                  aria-label={label}
                >
                  <Icon name={icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid oklch(80% 0.02 190 / .25)',
          paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem',
        }}>
          <p className="text-soft" style={{ fontSize: '.8rem', margin: 0 }}>
            © {year} Modus Care. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              ['/privacy', 'Privacy Policy'],
              ['/terms', 'Terms of Service'],
              ['/accessibility', 'Accessibility'],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="footer-link" style={{ fontSize: '.8rem', marginBottom: 0 }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
