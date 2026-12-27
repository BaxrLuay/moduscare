'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import { MC, TEL_HREF } from '@/data/contact'
import { SERVICES, SERVICE_AREAS } from '@/data/services'

const LINKS = [
  { href: '/about',    label: 'About' },
  { href: '/services', label: 'Services', panel: true },
  { href: '/ndis',     label: 'NDIS' },
  { href: '/referral', label: 'Referrals' },
  { href: '/careers',  label: 'Careers' },
  { href: '/contact',  label: 'Contact' },
]

// The services panel: one colour-coded tile per area, plus an "all" tile.
function ServicesPanel({ onPick }) {
  return (
    <div className="nav-panel-grid">
      {SERVICE_AREAS.map(area => (
        <Link key={area.id} href={area.href} className="nav-tile" data-tone={area.tone} onClick={onPick}>
          <span className="nav-tile-icon"><Icon name={area.icon} size={20} /></span>
          <span className="nav-tile-text">
            <strong>{area.label}</strong>
            <small>{area.count} {area.count === 1 ? 'support' : 'supports'}</small>
          </span>
        </Link>
      ))}
      <Link href="/services" className="nav-tile nav-tile--all" onClick={onPick}>
        <span className="nav-tile-text">
          <strong>All {SERVICES.length} services</strong>
          <small>Browse the full list</small>
        </span>
        <Icon name="arrow" size={18} />
      </Link>
    </div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Close the mobile sheet on any route change, including back/forward.
  useEffect(() => { setOpen(false) }, [pathname])

  // While the sheet is open: Escape closes it, and the page behind it
  // doesn't scroll.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const current = (href) => (pathname === href ? 'page' : undefined)

  return (
    <>
    <header className="nav-wrap">
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-current={current('/')}>
          <Image
            src="/brand_assets/Modus Care Logo.png"
            alt="Modus Care home"
            width={128}
            height={44}
            loading="eager"
            fetchPriority="high"
          />
        </Link>

        {/* Desktop */}
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(link =>
            link.panel ? (
              <div key={link.href} className="nav-has-panel">
                <Link href={link.href} className="nav-link" aria-current={current(link.href)}>
                  {link.label} <Icon name="chevron" size={13} />
                </Link>
                <div className="nav-panel">
                  <ServicesPanel />
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="nav-actions">
          <a href={TEL_HREF} className="nav-call" aria-label={`Call us on ${MC.phone}`} title={MC.phone}>
            <Icon name="phone" size={18} />
          </a>
          <Link href="/contact" className="btn btn--sm nav-cta">
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="nav-burger"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? 'Close' : 'Menu'}
          <span className="nav-burger-icon" data-open={open} aria-hidden="true"><span /><span /></span>
        </button>
      </div>
    </header>

      {/* Mobile sheet. Lives outside <header> so position:fixed resolves
          against the viewport, not the sticky header. */}
      <nav id="mobile-nav" className={`mobile-nav${open ? ' open' : ''}`} aria-label="Main">
        <div className="wrap">
          <ul className="plain-list mobile-nav-list">
            {[{ href: '/', label: 'Home' }, ...LINKS].map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="mobile-nav-link"
                  aria-current={current(link.href)}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-nav-label">Jump to a service area</p>
          <ServicesPanel onPick={() => setOpen(false)} />
          <div className="mobile-nav-actions">
            <Link href="/contact" className="btn" onClick={() => setOpen(false)}>Get started</Link>
            <a href={TEL_HREF} className="btn btn--quiet" onClick={() => setOpen(false)}>
              <Icon name="phone" size={16} /> {MC.phone}
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}
