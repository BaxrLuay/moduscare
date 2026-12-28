import Image from 'next/image'
import Doodle from '@/components/Doodle'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import Counter from '@/components/Counter'
import Icon from '@/components/Icon'
import CutOut from '@/components/CutOut'
import PageHero from '@/components/PageHero'
import { SERVICES } from '@/data/services'

export const metadata = {
  title: 'About Us – Modus Care',
  description: 'Learn about Modus Care: our story, mission, values, and the team behind our NDIS support services.',
}

const VALUES = [
  { icon: 'heart',     title: 'Dignity',      body: 'We treat every person with the respect and dignity they deserve, always.' },
  { icon: 'star',      title: 'Excellence',   body: 'We hold ourselves to the highest standard in every interaction and service.' },
  { icon: 'handshake', title: 'Partnership',  body: 'We work alongside participants, families, and coordinators as true partners.' },
  { icon: 'search',    title: 'Transparency', body: 'Honest communication, clear pricing, and no hidden agendas. Ever.' },
  { icon: 'sprout',    title: 'Growth',       body: "We invest in our workers' development so participants get the best support." },
  { icon: 'globe',     title: 'Inclusion',    body: 'A diverse team reflecting the communities we serve, welcoming everyone.' },
]

const PURPOSE = [
  { icon: 'target',    title: 'Our mission', body: 'To provide person-centred NDIS support that empowers every participant to live with dignity, independence, and joy, on their own terms.' },
  { icon: 'eye',       title: 'Our vision',  body: 'An Australia where every person with disability has seamless access to the support they need, when they need it, delivered by people who genuinely care.' },
  { icon: 'handshake', title: 'Our promise', body: 'We promise to listen first, act with integrity, and never stop improving. If we fall short, we own it and make it right, every single time.' },
]

const TEAM = [
  { name: 'Bakr Al-Mashhadani', role: 'Co-founder and CEO' },
  { name: 'Ahmed Shire',        role: 'Co-founder' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="About Modus Care"
        titleWidth="16ch"
        lede="An NDIS provider built on a simple belief: genuine care, real relationships, and deep respect for each person's goals are what great support is made of."
        tone="coral"
        image={{
          src: '/photos/cutouts/man-dark-glasses.webp',
          alt: 'A man in dark glasses and an orange polo, chin resting on his hand',
          width: 836, height: 1100, blob: 'b', tone: 'sky', crop: true,
        }}
      />

      {/* ── Story ── */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <ScrollReveal>
              <CutOut
                src="/photos/cutouts/man-clear-glasses.webp"
                alt="A smiling young man in glasses and a yellow jumper"
                width={896} height={1100} tone="lime" blob="c" crop className="cutout--section"
              >
                <Doodle kind="sparkle" color="var(--color-gold)" size={38} twinkle depth={14} style={{ right: '4%', top: '6%' }} />
                <Doodle kind="squiggle" color="var(--color-coral)" size={100} depth={-12} spin={-10} style={{ left: '-4%', top: '18%' }} />
              </CutOut>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <h2 style={{ marginBottom: '1.25rem' }}>
                Why we started <span className="hero-mark">Modus Care</span>
              </h2>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Modus Care was founded because the people closest to us (friends, family members,
                our community) weren't getting the quality of support they deserved. Too often, NDIS
                participants were matched with workers who weren't right for them, plans that
                didn't flex, and providers who prioritised volume over connection.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                We set out to do it differently. Starting in Wollert, Victoria, we built a small
                but deeply committed team with one goal: to actually change the lives of the
                people we support.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '2rem' }}>
                Today, with {SERVICES.length} support services and hundreds of participants across
                Victoria, that commitment has never wavered. Every decision we make starts with
                the same question: is this best for the participant?
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn">Work with us</Link>
                <Link href="/services" className="btn btn--quiet">Our services</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Promise ── */}
      <section className="band band--soft-sun wave-top">
        <div className="wrap">
          <ScrollReveal className="intro-center">
            {/* the star hangs off the words themselves, so it can't land on them */}
            <h2 style={{ margin: 0 }}>
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <Doodle kind="star" color="var(--color-coral)" size={32} twinkle depth={8} style={{ left: -58, top: '-.1em' }} className="doodle--hide-sm" />
                What drives everything we do
              </span>
            </h2>
          </ScrollReveal>
          <ul className="grid-3 plain-list">
            {PURPOSE.map((card, i) => (
              <li key={card.title}>
                <ScrollReveal pop delay={i * 100} style={{ height: '100%' }}>
                  <div className="why-card" style={{ '--accent': ['var(--color-coral)', 'var(--color-lime-deep)', 'var(--color-sky)'][i % 3], height: '100%' }}>
                    <span className="svc-tile"><Icon name={card.icon} size={24} /></span>
                    <h3 style={{ margin: '0 0 .6rem', fontSize: '1.4rem' }}>{card.title}</h3>
                    <p className="text-soft" style={{ lineHeight: 1.7 }}>{card.body}</p>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>The principles we live by</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Six values, applied in every shift, phone call, and plan review.
            </p>
          </ScrollReveal>
          <div className="mosaic">
            {VALUES.map(v => (
              <div key={v.title}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.75rem' }}>
                  <Icon name={v.icon} size={24} />
                  <h3 style={{ fontSize: '1.3rem', margin: 0 }}>{v.title}</h3>
                </div>
                <p className="text-soft" style={{ fontSize: '1.02rem', lineHeight: 1.7, margin: 0 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="band band--sun band--tight">
        <Doodle kind="loop" color="oklch(78% 0.16 85)" size={240} strokeWidth={4} style={{ right: '-3%', top: '10%' }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <p className="stats-sentence" style={{ margin: 0 }}>
            <strong><Counter target={200} />+</strong> participants supported,{' '}
            <strong><Counter target={SERVICES.length} /></strong> support services,{' '}
            <strong><Counter target={1} />+</strong> year of experience, and a{' '}
            <strong><Counter target={99} />%</strong> satisfaction rate.
          </p>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>The people behind the care</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              A passionate, diverse team united by one purpose: making a real difference in
              people's lives.
            </p>
          </ScrollReveal>
          <ul className="grid-3 plain-list">
            {TEAM.map((member, i) => (
              <li key={member.name}>
              <ScrollReveal delay={i * 100} pop>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
                  <span className="quote-avatar" aria-hidden="true" style={{ width: 72, height: 72, fontSize: '1.6rem', border: '2px solid var(--color-ink)', color: 'var(--color-ink)', background: ['var(--color-sun)', 'var(--color-lime)', 'var(--color-coral)', 'var(--color-sky)'][i % 4] }}>
                    {member.name.charAt(0)}
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '.2rem' }}>{member.name}</h3>
                    <p className="text-soft" style={{ fontSize: '1rem', fontWeight: 500, margin: 0 }}>{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/careers" className="btn btn--quiet">Join our team</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band" style={{ paddingTop: 'clamp(5rem, 9vw, 7rem)' }}>
        <div className="wrap">
          <ScrollReveal pop>
            <div className="cta-panel">
              <Doodle kind="sparkle" color="var(--color-sun)" size={40} twinkle depth={14} style={{ left: '4%', top: '-18px' }} />
              <Doodle kind="heart" color="var(--color-coral)" size={44} float depth={-12} style={{ right: '32%', top: '-20px' }} className="doodle--hide-sm" />
              <div>
                <h2 style={{ marginBottom: '1rem' }}>Ready to get started?</h2>
                <p className="text-soft" style={{ fontSize: '1.2rem', maxWidth: '44ch', marginBottom: '2rem', lineHeight: 1.65 }}>
                  Whether you're a new participant, a family member, or a coordinator, we'd love to
                  have a conversation.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Link href="/contact" className="btn btn--gold">Contact us today</Link>
                  <Link href="/ndis" className="btn btn--ondark">NDIS information</Link>
                </div>
              </div>
              <div className="cta-person">
                <Image src="/photos/cutouts/man-chin-fists.webp" alt="" width={817} height={1100} sizes="300px" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
