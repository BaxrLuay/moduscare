import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import Dots from './Dots'
import MapLink from './MapLink'
import { MC, TEL_HREF, MAIL_HREF, INSTAGRAM_HREF } from '@/data/contact'

const SERVICE_LINKS = [
  ['/services?cat=daily#daily',                 'Daily living support'],
  ['/services?cat=community#community',         'Community access'],
  ['/services?cat=therapeutic#therapeutic',     'Therapeutic supports'],
  ['/services?cat=coordination#coordination',   'Support coordination'],
]

const QUICK_LINKS = [
  ['/about',                          'About us'],
  ['/ndis',                           'NDIS information'],
  ['/contact',                        'Contact us'],
  ['/careers',                        'Careers'],
  ['/referral',                       'Make a referral'],
]

// Instagram only for now. Add a row here when another profile goes live.
const SOCIALS = [
  [INSTAGRAM_HREF, 'instagram', 'Modus Care on Instagram'],
]

export default function Footer() {
  // 2027 at the least; later years come in with each new build.
  const year = Math.max(2027, new Date().getFullYear())

  return (
    <footer className="band--ink site-footer wave-top wave-top--flip">
      <div className="wrap">

        <div className="grid-4" style={{ marginBottom: '3rem', gap: '2.5rem' }}>

          {/* Brand */}
          <div>
            <Image
              src="/brand_assets/Modus Care Logo.png"
              alt="Modus Care"
              width={128}
              height={44}
              className="footer-logo"
            />
            <p className="text-soft" style={{ fontSize: '.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>
              Person-centred NDIS support services helping participants live their best lives across Victoria.
            </p>
            <Dots />
            <p className="text-soft" style={{ fontSize: '.8rem', marginTop: '1rem', marginBottom: 0 }}>ABN {MC.abn}</p>
          </div>

          {/* Services */}
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="footer-heading">Services</h2>
            {SERVICE_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </nav>

          {/* Quick links */}
          <nav aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="footer-heading">Quick links</h2>
            {QUICK_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </nav>

          {/* Contact */}
          <div>
            <h2 className="footer-heading">Contact us</h2>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: '.9rem' }}>
              <a href={TEL_HREF} className="footer-link footer-link--icon">
                <Icon name="phone" size={16} /> {MC.phone}
              </a>
              <a href={MAIL_HREF} className="footer-link footer-link--icon">
                <Icon name="mail" size={16} /> {MC.email}
              </a>
              <MapLink address={MC.address} className="footer-link footer-link--icon">
                <Icon name="pin" size={16} /> {MC.address}
              </MapLink>
            </div>
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
              {SOCIALS.map(([href, icon, label]) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                  aria-label={`${label} (opens in a new tab)`}
                >
                  <Icon name={icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-base">
          <p className="text-soft" style={{ fontSize: '.8rem', margin: 0 }}>
            © {year} Modus Care. All rights reserved.
          </p>
          <nav aria-label="Legal" style={{ display: 'flex', columnGap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              ['/privacy', 'Privacy policy'],
              ['/terms', 'Terms of service'],
              ['/accessibility', 'Accessibility'],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="footer-link" style={{ fontSize: '.8rem' }}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
