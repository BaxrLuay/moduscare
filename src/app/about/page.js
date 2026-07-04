import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import Counter from '@/components/Counter'
import Icon from '@/components/Icon'

export const metadata = {
  title: 'About Us – Modus Care',
  description: 'Learn about Modus Care – our story, mission, values, and the team behind our NDIS support services.',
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
  { name: 'Alex Rivera', role: 'Founder & CEO' },
  { name: 'Jordan Lee',  role: 'Head of Support Services' },
  { name: 'Sam Nguyen',  role: 'NDIS Support Coordinator' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Page hero ── */}
      <section className="band--ink" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <div className="wrap">
          <p className="kicker" style={{ marginBottom: '.75rem' }}>Our story</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', marginBottom: '1rem', maxWidth: '16ch' }}>
            About Modus Care
          </h1>
          <p className="text-soft" style={{ fontSize: '1.1rem', maxWidth: '58ch', margin: 0, lineHeight: 1.7 }}>
            A NDIS provider built on the belief that genuine care, real relationships, and deep
            respect for each person's goals is the only way to deliver truly great support.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <ScrollReveal>
              <div style={{ position: 'relative', paddingRight: '1.5rem' }}>
                <div className="shape shape--dot" aria-hidden="true" style={{ right: '4%', top: -14, background: 'var(--color-gold)' }} />
                <div className="arch" style={{ position: 'relative', zIndex: 1, aspectRatio: '4 / 4.2', maxWidth: 440 }}>
                  <Image
                    src="/brand_assets/people_with_backgrounds/yellow background.jpg"
                    alt="A Modus Care participant enjoying support at home"
                    width={560}
                    height={600}
                  />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <h2 style={{ marginBottom: '1.25rem' }}>
                Why we started <span style={{ color: 'var(--color-teal)' }}>Modus Care</span>
              </h2>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Modus Care was founded because the people closest to us, friends, family members,
                community, weren't getting the quality of support they deserved. Too often, NDIS
                participants were matched with workers who weren't right for them, plans that
                didn't flex, and providers who prioritised volume over connection.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                We set out to do it differently. Starting in Wollert, Victoria, we built a small
                but deeply committed team with one goal: to actually change the lives of the
                people we support.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '2rem' }}>
                Today, with 18 registered support services and hundreds of participants across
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
      <section className="band band--cloud">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ margin: 0 }}>What drives everything we do</h2>
          </ScrollReveal>
          <div className="triptych">
            {PURPOSE.map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 100}>
                <div>
                  <Icon name={card.icon} size={26} className="text-soft" />
                  <h3 style={{ color: 'var(--color-teal-deep)', margin: '.75rem 0 .6rem', fontSize: '1.2rem' }}>
                    {card.title}
                  </h3>
                  <p className="text-soft" style={{ lineHeight: 1.75, fontSize: '.95rem', margin: 0 }}>{card.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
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
            {VALUES.map((v, i) => (
              <div key={v.title}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.75rem' }}>
                  <Icon name={v.icon} size={22} className="text-soft" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{v.title}</h3>
                </div>
                <p className="text-soft" style={{ fontSize: '.92rem', lineHeight: 1.7, margin: 0 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="band--teal band--tight">
        <div className="wrap">
          <p className="stats-sentence" style={{ margin: 0 }}>
            <strong style={{ color: 'var(--color-gold)' }}><Counter target={500} />+</strong> participants supported,{' '}
            <strong style={{ color: 'var(--color-gold)' }}><Counter target={18} /></strong> support services,{' '}
            <strong style={{ color: 'var(--color-gold)' }}><Counter target={5} />+</strong> years of experience, and a{' '}
            <strong style={{ color: 'var(--color-gold)' }}><Counter target={98} />%</strong> satisfaction rate.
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
          <div className="grid-3">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 100} pop>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
                  <span className="quote-avatar" style={{ width: 72, height: 72, fontSize: '1.5rem', background: 'var(--color-cloud)' }}>
                    {member.name.charAt(0)}
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '.2rem' }}>{member.name}</h3>
                    <p className="text-soft" style={{ fontSize: '.88rem', fontWeight: 500, margin: 0 }}>{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/careers" className="btn btn--quiet">Join our team</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band band--cloud">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <div className="arch--low" style={{ height: 320, marginBottom: '3rem' }}>
              <Image
                src="/brand_assets/people_with_backgrounds/pink background.jpg"
                alt="A Modus Care participant celebrating with their support team"
                width={1100}
                height={400}
                style={{ objectPosition: 'center 20%' }}
              />
            </div>
          </ScrollReveal>
          <h2 style={{ marginBottom: '1rem' }}>Ready to get started?</h2>
          <p className="text-soft" style={{ maxWidth: '50ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Whether you're a new participant, a family member, or a coordinator, we'd love to
            have a conversation.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn">Contact us today</Link>
            <Link href="/ndis" className="btn btn--quiet">NDIS information</Link>
          </div>
        </div>
      </section>
    </>
  )
}
