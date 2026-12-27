import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import Counter from '@/components/Counter'
import Icon from '@/components/Icon'
import CheckList from '@/components/CheckList'
import Doodle from '@/components/Doodle'
import ReviewCarousel from '@/components/ReviewCarousel'
import JourneyProgress from '@/components/JourneyProgress'
import { SERVICES, SERVICE_AREAS } from '@/data/services'
import { MC, TEL_HREF } from '@/data/contact'

const STEPS = [
  { num: '01', title: 'Contact us',         body: 'Reach out by phone, email, or our online form. We listen with no obligation.' },
  { num: '02', title: 'Free consultation',  body: 'We meet at a time and place that suits you to understand your goals and NDIS plan.' },
  { num: '03', title: 'Support plan',       body: 'Together we create a personalised plan that matches your funding and aspirations.' },
  { num: '04', title: 'Start your journey', body: 'Your matched support worker begins, and we check in regularly to keep things on track.' },
]

const AREA_PHOTOS = [
  { src: '/photos/cooking-at-home-hd.jpg',    alt: 'A man chopping vegetables in a bright kitchen',                       accent: 'var(--color-sun)' },
  { src: '/photos/together-outdoors-hd.jpg',  alt: 'A young man and an older man sharing a laugh outdoors, foreheads together', accent: 'var(--color-coral)' },
  { src: '/photos/laughing-outside-hd.jpg',   alt: 'Two men laughing together outside on a sunny day',                     accent: 'var(--color-lime-deep)' },
]

const REVIEWS = [
  {
    name: 'Sarah M.',
    role: 'NDIS participant, Melbourne',
    quote: 'Modus Care changed my life. My support worker actually listens and helps me achieve the goals I set for myself.',
  },
  {
    name: 'James K.',
    role: "Participant's father",
    quote: 'Finding the right provider was so stressful until we found Modus Care. The team is professional, caring, and always available when we need them.',
  },
  {
    name: 'Linda T.',
    role: 'Support coordinator',
    quote: 'I refer my clients to Modus Care with full confidence. Their communication is excellent and they genuinely put participants first.',
  },
]

// The cream cut-out has gaps in the shirt, so it only works on the sun panel.
const HERO_PEOPLE = [
  { src: '/photos/cutouts/white.png', alt: 'A grinning man in a blue hoodie pointing towards you',     width: 528, height: 1000, tone: 'coral', accent: 'var(--color-teal-deep)' },
  { src: '/photos/cutouts/cream.png', alt: 'A man laughing with his fists tucked under his chin',      width: 740, height: 1000, tone: 'sun',   accent: 'var(--color-coral)' },
  { src: '/photos/cutouts/grey.png',  alt: 'A man laughing with both hands on his cheeks',             width: 760, height: 978,  tone: 'sky',   accent: 'var(--color-lime-deep)' },
]

const STATS = [
  { n: <><Counter target={200} />+</>,         label: 'participants supported across Victoria', accent: 'var(--color-sun)' },
  { n: <Counter target={SERVICES.length} />,   label: 'NDIS support services',       accent: 'var(--color-coral)' },
  { n: '7 days',                               label: 'a week, including public holidays',      accent: 'var(--color-lime-deep)' },
  { n: <><Counter target={99} />%</>,          label: 'of participants are satisfied',          accent: 'var(--color-sky)' },
]

const COMING_SOON = [
  { state: 'New South Wales', desc: 'Register your interest to be among the first participants in NSW.' },
  { state: 'Queensland',      desc: "Leave your details and we'll be in touch when we launch." },
]

const NDIS_CATEGORIES = [
  { title: 'Core Supports',     dot: 'var(--color-sun)',   body: 'Daily living, personal care, and community activities.' },
  { title: 'Capital Supports',  dot: 'var(--color-lime)',  body: 'Assistive technology and home modifications.' },
  { title: 'Capacity Building', dot: 'var(--color-coral)', body: 'Skills development, therapy, and coordination.' },
]

export default function Home() {
  return (
    <>
      {/* ── Hero: a centred poster over three comic panels ── */}
      <section className="hero-home">
        <Doodle kind="sparkle" color="var(--color-gold)" size={38} twinkle depth={10} style={{ left: '7%', top: '9%' }} className="doodle--wide" />
        <Doodle kind="squiggle" color="var(--color-lime-deep)" size={120} depth={-12} spin={-12} style={{ left: '4%', top: '34%' }} />
        <Doodle kind="heart" color="var(--color-coral)" size={44} float depth={18} spin={14} style={{ right: '8%', top: '12%' }} className="doodle--wide" />
        <Doodle kind="loop" color="var(--color-sky)" size={130} depth={-14} spin={-8} style={{ right: '4%', top: '35%' }} />
        <div className="wrap">
          <h1 className="hero-enter d1">
            Support that puts <span className="hero-mark">you first</span>
          </h1>
          <p className="text-soft hero-lede hero-enter d2">
            Person-centred NDIS support across Victoria. From daily living to getting
            out in your community, we're with you every step of the way.
          </p>
          <div className="hero-actions hero-enter d3">
            <Link href="/contact" className="btn">Talk to us <Icon name="arrow" size={18} /></Link>
            <Link href="/services" className="btn btn--quiet">Explore services</Link>
          </div>
          <div className="hero-panels hero-enter d4">
            {HERO_PEOPLE.map(p => (
              <div key={p.src} className={`hero-panel tone-${p.tone}`} style={{ '--accent': p.accent }}>
                <div className="hero-panel-view">
                  <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 640px) 32vw, 340px" quality={85} preload />
                </div>
              </div>
            ))}
          </div>
          <p className="hero-trust hero-enter d4">
            <span><Icon name="check" size={18} strokeWidth={2.5} /> Plan-managed and self-managed</span>
            <span><Icon name="phone" size={18} /> <a href={TEL_HREF} className="text-link">{MC.phone}</a></span>
            <span><Icon name="calendar" size={18} /> 7 days a week</span>
          </p>
        </div>
      </section>

      {/* ── What we do: a numbered index of the service areas ── */}
      <section className="band wave-top">
        <div className="wrap">
          <div className="area-layout">
            <div>
              <ScrollReveal className="index-intro">
                <h2>What can we help with?</h2>
                <p className="text-soft">
                  {SERVICES.length} NDIS supports, sorted into {SERVICE_AREAS.length} areas. Pick the one that sounds like you.
                </p>
              </ScrollReveal>
              <ol className="area-index plain-list">
                {SERVICE_AREAS.map((area, i) => (
                  <li key={area.id}>
                    <ScrollReveal delay={i * 60}>
                      <Link href={area.href} className={`area-row tone-${area.tone}`}>
                        <span className="area-num" aria-hidden="true">{i + 1}</span>
                        <span className="area-chip"><Icon name={area.icon} size={26} /></span>
                        <span className="area-text">
                          <strong>{area.label}</strong>
                          <span>{area.blurb}</span>
                        </span>
                        <span className="area-count">{area.count} {area.count === 1 ? 'support' : 'supports'}</span>
                        <Icon name="arrow" size={22} className="area-arrow" />
                      </Link>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
              <div className="index-more">
                <Link href="/services" className="btn btn--quiet">
                  See all {SERVICES.length} services <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>

            <ScrollReveal pop className="photo-stack">
              {AREA_PHOTOS.map(photo => (
                <div key={photo.src} className="photo-panel" style={{ '--accent': photo.accent }}>
                  <Image src={photo.src} alt={photo.alt} width={2400} height={1600} quality={85} sizes="(max-width: 880px) 40vw, 340px" />
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="band band--soft-sun wave-top">
        <Doodle kind="sparkle" color="var(--color-gold)" size={38} twinkle depth={14} style={{ right: '6%', top: '22%' }} className="doodle--hide-sm" />
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Getting started is simple</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              From first contact to your first shift, most participants are up and running within a week.
            </p>
          </ScrollReveal>

          <JourneyProgress className="journey" role="list">
            <svg className="journey-connector" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="journey-base"
                d="M27 30 C 113 6, 199 54, 285 30 S 456 6, 542 30 S 714 54, 800 30 S 942 12, 992 30"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeDasharray="1 8" strokeLinecap="round"
              />
            </svg>
            <svg className="journey-connector journey-fill" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M27 30 C 113 6, 199 54, 285 30 S 456 6, 542 30 S 714 54, 800 30 S 942 12, 992 30"
                fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="1"
              />
            </svg>
            {STEPS.map(step => (
              <div key={step.num} role="listitem" data-step>
                <div className="journey-num" aria-hidden="true">{step.num}</div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '.5rem' }}>{step.title}</h3>
                <p className="text-soft" style={{ fontSize: '1.02rem', maxWidth: '28ch', margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </JourneyProgress>

          <div style={{ marginTop: '3rem' }}>
            <Link href="/contact" className="btn">Start your journey <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="band band--lime wave-top">
        <Doodle kind="squiggle" color="oklch(72% 0.2 133)" size={220} spin={8} strokeWidth={4} style={{ left: '-3%', top: '12%' }} />
        <Doodle kind="loop" color="oklch(72% 0.2 133)" size={240} spin={-6} strokeWidth={4} style={{ right: '-4%', bottom: '8%' }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="split split--reviews">
            <ScrollReveal>
              <h2 style={{ marginBottom: '1rem' }}>Real people, real progress</h2>
              <p className="text-soft" style={{ maxWidth: '36ch' }}>
                Participants, families and coordinators on what it's like to work with us.
              </p>
              <Doodle kind="heart" color="var(--color-coral)" size={46} float depth={12} style={{ position: 'relative', marginTop: '1rem' }} />
            </ScrollReveal>
            <ScrollReveal pop delay={120}>
              <ReviewCarousel reviews={REVIEWS} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Why us: the story on one side, the numbers on the other ── */}
      <section className="band wave-top wave-top--flip">
        <div className="wrap">
          <div className="split split--care">
            <ScrollReveal>
              <h2 style={{ marginBottom: '1rem' }}>
                Small teams, steady workers, <span className="hero-mark">genuine care</span>
              </h2>
              <p className="text-soft" style={{ marginBottom: '1.5rem', lineHeight: 1.75, maxWidth: '54ch' }}>
                Founded with a simple belief: that every person with disability deserves support
                that truly sees them. That means workers who stay, plans that flex as your life
                does, and support that turns up when it says it will.
              </p>
              <CheckList items={[
                  'NDIS support across Victoria',
                  'Support workers with lived experience',
                  'Available 7 days, including public holidays',
                  'Culturally diverse, multilingual team',
                ]} gap=".75rem" style={{ marginBottom: '2rem' }} fontSize="1.05rem" />
              <Link href="/about" className="btn btn--quiet">Our story <Icon name="arrow" size={18} /></Link>
            </ScrollReveal>

            <ul className="stat-grid plain-list">
              {STATS.map((stat, i) => (
                <li key={stat.label}>
                  <ScrollReveal pop delay={i * 90} style={{ height: '100%' }}>
                    <div className="why-card" style={{ '--accent': stat.accent, height: '100%' }}>
                      <div className="why-num">{stat.n}</div>
                      <p>{stat.label}</p>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── NDIS band ── */}
      <section className="band band--teal wave-top">
        <Doodle kind="sparkle" color="var(--color-sun)" size={36} twinkle depth={12} style={{ right: '8%', top: '14%' }} />
        <Doodle kind="loop" color="oklch(45% 0.06 195)" size={240} strokeWidth={4} style={{ left: '-4%', bottom: '6%' }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="split">
            <div>
              <h2 style={{ marginBottom: '1rem' }}>
                New to the NDIS? We'll guide you through it.
              </h2>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '2rem', maxWidth: '52ch' }}>
                Our experienced team helps you understand your plan, maximise your funding, and
                connect with the right supports, at no extra cost.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/ndis" className="btn btn--gold">Learn about the NDIS</Link>
                <Link href="/contact" className="btn btn--ondark">Speak to us</Link>
              </div>
            </div>

            <ul className="plain-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {NDIS_CATEGORIES.map(({ title, dot, body }) => (
                <li key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ width: 16, height: 16, minWidth: 16, borderRadius: 999, background: dot, marginTop: '.35rem' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '.2rem' }}>
                      {title}
                    </div>
                    <div className="text-soft" style={{ fontSize: '1.02rem', lineHeight: 1.6 }}>
                      {body}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Locations ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Where we operate</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Currently serving Victoria, with NSW and QLD on the way.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="loc-panel">
              <div className="loc-photo">
                <Image
                  src="/photos/suburb-hillside-hd.jpg"
                  alt="Houses and gum trees on a hillside in a Melbourne suburb"
                  width={2400}
                  height={1800}
                  quality={85}
                  sizes="(max-width: 880px) 92vw, 540px"
                />
              </div>
              <div className="loc-list">
                <div>
                  <h3 style={{ fontSize: '1.8rem' }}>Victoria</h3>
                  <p className="loc-status loc-status--open">Now open</p>
                  <p className="text-soft">
                    Servicing Melbourne metro and Greater Victoria. Wollert HQ. Accepting new participants now.
                  </p>
                  <Link href="/contact" className="btn btn--sm">Get support in VIC</Link>
                </div>
                {COMING_SOON.map(loc => (
                  <div key={loc.state} className="loc-soon">
                    <h3>{loc.state}</h3>
                    <p className="loc-status">Coming soon</p>
                    <p className="text-soft">{loc.desc}</p>
                    <Link href="/contact" className="btn btn--quiet btn--sm">
                      Register interest<span className="sr-only"> for {loc.state}</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band" style={{ paddingTop: 'clamp(5rem, 9vw, 7rem)' }}>
        <div className="wrap">
          <ScrollReveal pop>
            <div className="cta-panel">
              <Doodle kind="sparkle" color="var(--color-sun)" size={40} twinkle depth={14} style={{ left: '4%', top: '-18px' }} />
              <Doodle kind="squiggle" color="var(--color-lime)" size={120} depth={-10} spin={-6} style={{ right: '30%', top: '-26px' }} className="doodle--hide-sm" />
              <div>
                <h2 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.1rem)', marginBottom: '1rem' }}>
                  Ready to live your best life?
                </h2>
                <p className="text-soft" style={{ fontSize: '1.2rem', maxWidth: '44ch', marginBottom: '2rem', lineHeight: 1.65 }}>
                  Get in touch for a free, no-obligation consultation. We'll match you with the right
                  supports and workers for your goals.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Link href="/contact" className="btn btn--gold">Book a free consultation</Link>
                  <a href={TEL_HREF} className="btn btn--ondark"><Icon name="phone" size={16} /> {MC.phone}</a>
                </div>
              </div>
              <div className="cta-person">
                <Image
                  src="/photos/cutouts/red.png"
                  alt=""
                  width={760}
                  height={999}
                  sizes="300px"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
