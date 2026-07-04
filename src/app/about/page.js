import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import Counter from '@/components/Counter'

export const metadata = {
  title: 'About Us – Modus Care',
  description: 'Learn about Modus Care – our story, mission, values, and the team behind our NDIS support services.',
}

const VALUES = [
  { icon: '❤️', color: '#FF6B9D', title: 'Dignity',       body: 'We treat every person with the respect and dignity they deserve, always.' },
  { icon: '🌟', color: '#FFC947', title: 'Excellence',    body: 'We hold ourselves to the highest standard in every interaction and service.' },
  { icon: '🤝', color: '#7B2FBE', title: 'Partnership',   body: 'We work alongside participants, families, and coordinators as true partners.' },
  { icon: '🔍', color: '#2EC4B6', title: 'Transparency',  body: 'Honest communication, clear pricing, and no hidden agendas. Ever.' },
  { icon: '🌱', color: '#FF6B9D', title: 'Growth',        body: 'We invest in our workers\' development so participants get the best support.' },
  { icon: '🌏', color: '#FFC947', title: 'Inclusion',     body: 'A diverse team reflecting the communities we serve, welcoming everyone.' },
]

const TEAM = [
  { name: 'Alex Rivera',  role: 'Founder & CEO',            emoji: '👤', color: '#FF6B9D' },
  { name: 'Jordan Lee',   role: 'Head of Support Services', emoji: '👤', color: '#7B2FBE' },
  { name: 'Sam Nguyen',   role: 'NDIS Support Coordinator', emoji: '👤', color: '#2EC4B6' },
]

const STATS = [
  { count: 500,  suffix: '+', label: 'Participants Supported' },
  { count: 18,   suffix: '',  label: 'Support Services' },
  { count: 5,    suffix: '+', label: 'Years Experience' },
  { count: 98,   suffix: '%', label: 'Satisfaction Rate' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{ background: '#1a1a2e', padding: '5rem 0 4rem', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="section-label" style={{ display: 'inline-flex', background: '#FF6B9D', color: '#fff', borderColor: '#FF6B9D', marginBottom: '1.5rem' }}>
            Our Story
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem,5vw,3.75rem)', marginBottom: '1.25rem' }}>
            About <span style={{ color: '#FFC947' }}>Modus Care</span>
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
            A NDIS provider built on the belief that genuine care, real relationships, and deep respect for each person's goals is the only way to deliver truly great support.
          </p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <ScrollReveal>
              <div style={{ borderRadius: 24, overflow: 'hidden', border: '3px solid #1a1a2e', boxShadow: '8px 8px 0 #FFC947' }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/yellow background.jpg"
                  alt="Modus Care team"
                  width={560}
                  height={420}
                  style={{ width: '100%', height: 420, objectFit: 'cover' }}
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="section-label">Our Story</div>
              <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1.25rem' }}>
                Why we started <span style={{ color: '#7B2FBE' }}>Modus Care</span>
              </h2>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Modus Care was founded because the people closest to us — friends, family members, community — weren't getting the quality of support they deserved. Too often, NDIS participants were matched with workers who weren't right for them, plans that didn't flex, and providers who prioritised volume over connection.
              </p>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                We set out to do it differently. Starting in Wollert, Victoria, we built a small but deeply committed team with one goal: to actually change the lives of the people we support.
              </p>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem' }}>
                Today, with 18 registered support services and hundreds of participants across Victoria, that commitment has never wavered. Every decision we make starts with the same question: is this best for the participant?
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-candy">Work With Us</Link>
                <Link href="/services" className="btn-ghost">Our Services</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Promise ── */}
      <section style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Our Purpose</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>What drives everything we do</h2>
          </ScrollReveal>
          <div className="grid-3">
            {[
              { icon: '🎯', color: '#FF6B9D', shadow: 'sh-pk', title: 'Our Mission', body: 'To provide person-centred NDIS support that empowers every participant to live with dignity, independence, and joy — on their own terms.' },
              { icon: '🔭', color: '#7B2FBE', shadow: 'sh-vi', title: 'Our Vision', body: 'An Australia where every person with disability has seamless access to the support they need, when they need it, delivered by people who genuinely care.' },
              { icon: '🤝', color: '#2EC4B6', shadow: 'sh-em', title: 'Our Promise', body: 'We promise to listen first, act with integrity, and never stop improving. If we fall short, we own it and make it right — every single time.' },
            ].map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 100} pop>
                <div className={`card ${card.shadow}`} style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{card.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.25rem', color: card.color, marginBottom: '.75rem' }}>{card.title}</h3>
                  <p style={{ color: '#4b5563', lineHeight: 1.7, fontSize: '.95rem' }}>{card.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="dot-bg" style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Our Values</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>The principles we live by</h2>
          </ScrollReveal>
          <div className="grid-3">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.875rem', marginBottom: '.875rem' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: v.color + '20', border: `2px solid ${v.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                      {v.icon}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.1rem', color: v.color }}>{v.title}</h3>
                  </div>
                  <p style={{ color: '#6b7280', fontSize: '.9rem', lineHeight: 1.7 }}>{v.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section style={{ padding: '5rem 0', background: '#fff' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Our Team</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>The people behind the care</h2>
            <p style={{ color: '#6b7280', marginTop: '.75rem', maxWidth: 480, margin: '.75rem auto 0' }}>
              A passionate, diverse team united by one purpose — making a real difference in people's lives.
            </p>
          </ScrollReveal>
          <div className="grid-3">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 100} pop>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div style={{ width: 100, height: 100, borderRadius: '50%', background: member.color + '20', border: `3px solid ${member.color}`, margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                    {member.emoji}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.1rem', marginBottom: '.25rem' }}>{member.name}</h3>
                  <p style={{ color: member.color, fontSize: '.875rem', fontWeight: 600 }}>{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/careers" className="btn-ghost">Join Our Team</Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: '#FF6B9D', padding: '3.5rem 0', borderTop: '3px solid #1a1a2e', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap">
          <div className="grid-4" style={{ textAlign: 'center' }}>
            {STATS.map(({ count, suffix, label }) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 900, fontSize: '3rem', color: '#fff', lineHeight: 1, marginBottom: '.25rem' }}>
                  <Counter target={count} suffix={suffix} />
                </div>
                <div style={{ color: 'rgba(255,255,255,.8)', fontSize: '.9rem', fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <Image
              src="/brand_assets/people_with_backgrounds/pink background.jpg"
              alt="Join Modus Care"
              width={1100}
              height={400}
              style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 24, border: '3px solid #1a1a2e', boxShadow: '8px 8px 0 #1a1a2e', marginBottom: '3rem' }}
            />
          </ScrollReveal>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>Ready to get started?</h2>
          <p style={{ color: '#6b7280', maxWidth: 500, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Whether you're a new participant, a family member, or a coordinator — we'd love to have a conversation.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-candy">Contact Us Today</Link>
            <Link href="/ndis" className="btn-ghost">NDIS Information</Link>
          </div>
        </div>
      </section>
    </>
  )
}
