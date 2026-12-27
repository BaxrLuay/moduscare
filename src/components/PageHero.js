import Link from 'next/link'
import Image from 'next/image'
import Doodle from '@/components/Doodle'

// Inner-page hero: an outlined comic panel in the page's own colour (`tone`:
// sun, lime, coral, sky or teal), inset from the page edges like the nav bar.
// A breadcrumb orients the visitor instead of an eyebrow label.
// Pass `image` ({ src, alt, width, height, cutout, position }) for a round
// porthole that hangs off the panel's bottom edge. Cut-out people pop out of
// the top of the circle; photos sit inside it. `flip` puts it on the left.
export default function PageHero({ crumb, title, titleWidth = '18ch', lede, children, compact = false, image, flip = false, tone = 'teal' }) {
  const classes = ['page-hero', `tone-${tone}`, compact && 'page-hero--compact', image && 'page-hero--image', flip && 'page-hero--flip'].filter(Boolean).join(' ')

  return (
    <section className={classes}>
      <div className="page-hero-panel">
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
          <div className={`porthole hero-enter d2${image.cutout ? ' porthole--cutout' : ''}`}>
            <Doodle kind="sparkle" color="var(--color-gold)" size={38} twinkle depth={14} style={{ left: '-9%', top: '6%' }} />
            <Doodle kind="squiggle" color="var(--color-coral)" size={86} depth={-12} spin={-14} style={{ right: '-13%', top: '16%' }} className="doodle--hide-sm" />
            <div className="porthole-glass" />
            <div className="porthole-view">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 880px) 240px, 350px"
                quality={85}
                preload
                style={image.position ? { objectPosition: image.position } : undefined}
              />
            </div>
            <div className="porthole-rim" />
          </div>
        )}
      </div>
    </section>
  )
}
