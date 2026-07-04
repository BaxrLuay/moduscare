import Link from 'next/link'
import Image from 'next/image'

const MC = {
  phone:   '0450 995 102',
  email:   'info@moduscare.com.au',
  address: '16 Mombassa Drive, Wollert VIC 3750',
  abn:     '15 696 570 733',
}

const SERVICE_LINKS = [
  ['/services#daily',         'Daily Living Support'],
  ['/services#accommodation', 'SIL & Accommodation'],
  ['/services#community',     'Community Access'],
  ['/services#coordination',  'Support Coordination'],
  ['/services#therapeutic',   'Therapeutic Supports'],
]

const QUICK_LINKS = [
  ['/about',           'About Us'],
  ['/ndis',            'NDIS Information'],
  ['/contact',         'Contact Us'],
  ['/careers',         'Careers'],
  ['/contact#referral','Make a Referral'],
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: '#1a1a2e', color: '#fff', borderTop: '3px solid #1a1a2e' }}>
      <div className="wrap" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>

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
            <p style={{ color: '#9ca3af', fontSize: '.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>
              Person-centred NDIS support services helping participants live their best lives across Victoria.
            </p>
            <p style={{ color: '#6b7280', fontSize: '.8rem' }}>ABN: {MC.abn}</p>
            <p style={{ color: '#6b7280', fontSize: '.8rem', marginTop: '.25rem' }}>Registered NDIS Provider</p>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '1rem', color: '#FFC947' }}>Services</h4>
            {SERVICE_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '1rem', color: '#FFC947' }}>Quick Links</h4>
            {QUICK_LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="footer-link footer-link-amber">{label}</Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '1rem', color: '#FFC947' }}>Contact Us</h4>
            <div style={{ color: '#9ca3af', fontSize: '.875rem', lineHeight: 2.2 }}>
              <div>📞 <a href={`tel:${MC.phone.replace(/\s/g,'')}`} style={{ color: '#9ca3af' }}>{MC.phone}</a></div>
              <div>✉️ <a href={`mailto:${MC.email}`} style={{ color: '#9ca3af' }}>{MC.email}</a></div>
              <div>📍 {MC.address}</div>
            </div>
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '1.25rem' }}>
              {[['https://instagram.com', '📷', '#FF6B9D'], ['https://facebook.com', '👍', '#7B2FBE'], ['https://linkedin.com', '💼', '#2EC4B6']].map(([href, emoji, color]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', width:36, height:36, borderRadius:'50%', border:`2px solid ${color}`, fontSize:'.9rem', transition:'background .15s' }}
                >
                  {emoji}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #374151', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#6b7280', fontSize: '.8rem' }}>
            © {year} Modus Care. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map(label => (
              <span key={label} style={{ color: '#6b7280', fontSize: '.8rem', cursor: 'pointer' }}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
