import Link from 'next/link'
import CutOut from '@/components/CutOut'
import Doodle from '@/components/Doodle'

// Inner-page hero: a wash of the page's own colour (`tone`: sun, lime, coral,
// sky or teal) with a curved foot. A breadcrumb orients the visitor instead of
// an eyebrow label. Pass `image` (CutOut props: src, alt, width, height, blob,
// crop, tone) for a free-standing person. `flip` puts them on the left.
export default function PageHero({ crumb, title, titleWidth = '18ch', lede, children, compact = false, image, flip = false, tone = 'teal' }) {
  const classes = ['page-hero', `tone-${tone}`, compact && 'page-hero--compact', image && 'page-hero--image', flip && 'page-hero--flip'].filter(Boolean).join(' ')

  return (
    <section className={classes}>
      <div className="wrap page-hero-inner">
        {!image && (
          <Doodle kind="loop" color="var(--tone)" size={180} strokeWidth={5} depth={-12} style={{ right: '5%', top: '28%' }} className="doodle--hide-sm" />
        )}
        <div className="page-hero-text hero-enter d1">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          <h1 style={{ maxWidth: titleWidth }}>{title}</h1>
          {lede && <p className="text-soft page-hero-lede">{lede}</p>}
          {children}
        </div>

        {image && (
          <CutOut tone={tone} sizes="(max-width: 880px) 360px, 470px" preload {...image} className="hero-enter d2">
            <Doodle kind="sparkle" color="var(--color-gold)" size={40} twinkle depth={14} style={{ left: '0%', top: '8%' }} />
            <Doodle kind="squiggle" color="var(--color-coral)" size={96} depth={-12} spin={-14} style={{ right: '-9%', top: '3%' }} className="doodle--hide-sm" />
          </CutOut>
        )}
      </div>
    </section>
  )
}
