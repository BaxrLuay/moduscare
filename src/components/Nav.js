'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/',         label: 'Home' },
  { href: '/about',    label: 'About' },
  {
    href: '/services', label: 'Services',
    dropdown: [
      { href: '/services#daily',         label: 'Daily Living' },
      { href: '/services#accommodation', label: 'Accommodation' },
      { href: '/services#community',     label: 'Community' },
      { href: '/services#therapeutic',   label: 'Therapeutic' },
      { href: '/services#coordination',  label: 'Coordination' },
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
                  {link.label} ▾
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
          <Link href="/contact" className="btn-candy nav-cta" style={{ padding: '.625rem 1.25rem', fontSize: '.9rem' }}>
            Get Started
          </Link>
        </nav>

        {/* Hamburger */}
        <button className="nav-hamburger" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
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
              className="nav-link"
              style={{ display: 'block', padding: '.875rem 0', borderBottom: '1px solid #e5e7eb', fontSize: '1.1rem' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
            {link.dropdown?.map(sub => (
              <Link
                key={sub.href}
                href={sub.href}
                style={{ display: 'block', padding: '.625rem 1rem', color: '#7B2FBE', fontSize: '.9rem' }}
                onClick={() => setOpen(false)}
              >
                {sub.label}
              </Link>
            ))}
          </div>
        ))}
        <div style={{ marginTop: '1.5rem' }}>
          <Link href="/contact" className="btn-candy" onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      </div>
    </header>
  )
}
