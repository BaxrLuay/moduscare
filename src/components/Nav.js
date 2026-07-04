'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Icon from './Icon'

const LINKS = [
  { href: '/',         label: 'Home' },
  { href: '/about',    label: 'About' },
  {
    href: '/services', label: 'Services',
    dropdown: [
      { href: '/services?cat=daily#daily',         label: 'Daily Living' },
      { href: '/services?cat=accommodation#accommodation', label: 'Accommodation' },
      { href: '/services?cat=community#community',     label: 'Community' },
      { href: '/services?cat=therapeutic#therapeutic',   label: 'Therapeutic' },
      { href: '/services?cat=coordination#coordination',  label: 'Coordination' },
    ],
  },
  { href: '/ndis',     label: 'NDIS' },
  { href: '/contact',  label: 'Contact' },
  { href: '/careers',  label: 'Careers' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image
            src="/brand_assets/Modus Care Logo.png"
            alt="Modus Care"
            width={140}
            height={44}
            style={{ height: 44, width: 'auto', objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Desktop */}
        <nav className="nav-links">
          {LINKS.map(link =>
            link.dropdown ? (
              <div key={link.href} className="nav-dropdown">
                <Link href={link.href} className={`nav-link${pathname === link.href ? ' active' : ''}`}>
                  {link.label} <Icon name="chevron" size={13} />
                </Link>
                <div className="nav-dropdown-menu">
                  {link.dropdown.map(sub => (
                    <Link key={sub.href} href={sub.href}>{sub.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={`nav-link${pathname === link.href ? ' active' : ''}`}>
                {link.label}
              </Link>
            )
          )}
        </nav>
        <a href="tel:0450995102" className="nav-phone">
          <Icon name="phone" size={15} /> 0450 995 102
        </a>
        <Link href="/contact" className="btn btn--sm nav-cta">
          Get started
        </Link>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span style={{ transform: open ? 'rotate(45deg) translate(5px,6px)' : '' }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'rotate(-45deg) translate(5px,-6px)' : '' }} />
        </button>
      </div>

      {/* Mobile panel */}
      <div className={`mobile-nav${open ? ' open' : ''}`}>
        {LINKS.map(link => (
          <div key={link.href}>
            <Link
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
            {link.dropdown?.map(sub => (
              <Link
                key={sub.href}
                href={sub.href}
                className="mobile-nav-sub"
                onClick={() => setOpen(false)}
              >
                {sub.label}
              </Link>
            ))}
          </div>
        ))}
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link href="/contact" className="btn" onClick={() => setOpen(false)}>Get started</Link>
          <a href="tel:0450995102" className="nav-phone" style={{ display: 'inline-flex' }} onClick={() => setOpen(false)}>
            <Icon name="phone" size={15} /> 0450 995 102
          </a>
        </div>
      </div>
    </header>
  )
}
