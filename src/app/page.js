import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const STEPS = [
  { num: '01', bg: 'oklch(68% 0.22 0)',        title: 'Contact Us',         body: 'Reach out by phone, email, or our online form. We listen with no obligation.' },
  { num: '02', bg: 'oklch(82% 0.18 80)',        title: 'Free Consultation',  body: 'We meet at a time and place that suits you to understand your goals and NDIS plan.' },
  { num: '03', bg: 'oklch(45% 0.22 295)',       title: 'Support Plan',       body: 'Together we create a personalised plan that matches your funding and aspirations.' },
  { num: '04', bg: 'oklch(73% 0.15 185)',       title: 'Start Your Journey', body: 'Your matched support worker begins — and we check in regularly to keep things on track.' },
]

const MARQUEE_ITEMS = [
  '🏠 Supported Independent Living', '👥 Community Access', '💼 Support Coordination',
  '🧠 Behaviour Support', '🍽️ Daily Living', '🚗 Transport', '🏋️ Allied Health',
  '📋 Plan Management', '🌱 Early Childhood', '❤️ Personal Care',
]

const FEATURED_SERVICES = [
  {
    label: 'SIL',
    title: 'Supported Independent Living',
    body: "Live in a home that's yours, with the right people around you. We support over 500 participants across Victoria with 24/7 care matched to your goals, not a roster.",
    img: '/brand_assets/people_with_backgrounds/cream background.jpg',
    imgAlt: 'Modus Care participant living independently with support worker',
    accent: 'oklch(45% 0.22 295)',
    cta: 'Explore SIL',
    href: '/services#accommodation',
    flip: false,
  },
  {
    label: 'Daily Living',
    title: 'Daily Living Skills',
    body: 'Cooking, budgeting, personal care, getting to work — the stuff that makes a life run. We build your confidence in the everyday, so independence becomes less effortful over time.',
    img: '/brand_assets/people_with_backgrounds/yellow background.jpg',
    imgAlt: 'Support worker helping participant build daily living skills',
    accent: 'oklch(82% 0.18 80)',
    cta: 'Daily Living Support',
    href: '/services#daily',
    flip: true,
  },
  {
    label: 'Community',
    title: 'Community Participation',
    body: 'Sport, volunteering, social groups, classes — whatever connects you to your community. Our workers go with you, not in front of you. Your interests lead.',
    img: '/brand_assets/people_with_backgrounds/pink background.jpg',
    imgAlt: 'Participant engaging in community activities with Modus Care support',
    accent: 'oklch(68% 0.22 0)',
    cta: 'Get Involved',
    href: '/services#community',
    flip: false,
  },
]

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="dot-bg"
        style={{ padding: '5rem 0 4rem', overflow: 'hidden', position: 'relative' }}
      >
        {/* Static poster shapes */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '6%', right: '3%',
          width: 128, height: 128,
          background: 'oklch(82% 0.18 80)',
          border: '3px solid oklch(15% 0.025 55)',
          transform: 'rotate(12deg)',
          zIndex: 0,
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: '10%', left: '2%',
          width: 80, height: 80, borderRadius: '50%',
          background: 'oklch(68% 0.22 0)',
          border: '3px solid oklch(15% 0.025 55)',
          zIndex: 0,
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', top: '52%', left: '5%',
          width: 44, height: 44,
          background: 'oklch(45% 0.22 295)',
          border: '3px solid oklch(15% 0.025 55)',
          transform: 'rotate(-18deg)',
          zIndex: 0,
        }} />

        <div className="wrap">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '3rem', alignItems: 'center',
            position: 'relative', zIndex: 1,
          }}>
            <div>
              <div className="section-label" style={{ marginBottom: '1.5rem' }}>
                NDIS Registered Provider
              </div>
              <h1 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 900, marginBottom: '1.25rem', lineHeight: 1.1,
              }}>
                Support that puts{' '}
                <span className="squiggle" style={{ color: 'oklch(45% 0.22 295)' }}>you first</span>
              </h1>
              <p style={{
                fontSize: '1.15rem', color: 'oklch(42% 0.012 55)',
                marginBottom: '2rem', maxWidth: '52ch', lineHeight: 1.7,
              }}>
                Person-centred NDIS support services across Victoria. From daily living to supported
                independent living — we're with you every step of the way.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-candy">Get Started Today</Link>
                <Link href="/services" className="btn-ghost">Explore Services</Link>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: 20, overflow: 'hidden',
                border: '3px solid oklch(15% 0.025 55)',
                boxShadow: '8px 8px 0 oklch(15% 0.025 55)',
              }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/cream background.jpg"
                  alt="Modus Care participant with their support worker, smiling"
                  width={580}
                  height={440}
                  style={{ width: '100%', height: 440, objectFit: 'cover' }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <section style={{
        background: 'oklch(18% 0.015 55)',
        padding: '1rem 0',
        borderTop: '2px solid oklch(15% 0.025 55)',
        borderBottom: '2px solid oklch(15% 0.025 55)',
        overflow: 'hidden',
      }}>
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} style={{
                color: 'oklch(82% 0.18 80)',
                fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                fontWeight: 700, fontSize: '.95rem',
                whiteSpace: 'nowrap', padding: '0 1.5rem',
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Preview ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '4rem', alignItems: 'center',
          }}>
            <ScrollReveal>
              <div style={{
                borderRadius: 20, overflow: 'hidden',
                border: '3px solid oklch(15% 0.025 55)',
                boxShadow: '8px 8px 0 oklch(68% 0.22 0)',
              }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/green background.jpg"
                  alt="Modus Care team working with participants in Victoria"
                  width={560}
                  height={420}
                  style={{ width: '100%', height: 420, objectFit: 'cover' }}
                />
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={100}>
                <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
                  Changing lives through{' '}
                  <span style={{ color: 'oklch(68% 0.22 0)' }}>genuine care</span>
                </h2>
                <p style={{
                  color: 'oklch(42% 0.012 55)', marginBottom: '1.25rem',
                  lineHeight: 1.8, maxWidth: '60ch',
                }}>
                  Founded with a simple belief — that every person with disability deserves support
                  that truly sees them. Modus Care was built to do things differently: smaller,
                  more attentive teams, workers who stay, and plans that flex as your life does.
                </p>
                <p style={{
                  color: 'oklch(42% 0.012 55)', marginBottom: '2rem',
                  lineHeight: 1.8, maxWidth: '60ch',
                }}>
                  Based in Wollert, we serve participants across Melbourne and regional Victoria
                  with 18 registered NDIS support services and over 500 people supported to date.
                </p>
                <div style={{
                  display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem',
                }}>
                  {[
                    'Registered NDIS provider across Victoria',
                    'Support workers with lived experience',
                    'Available 7 days, including public holidays',
                    'Culturally diverse, multilingual team',
                  ].map(text => (
                    <div key={text} className="check-row">
                      <span className="check-icon" aria-hidden="true">✓</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/about" className="btn-candy btn-candy--amber">Our Story</Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Services — alternating rows ── */}
      <section style={{ padding: '2rem 0 5rem', background: 'oklch(97.5% 0.012 85)' }}>
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '.5rem' }}>
              What we do best
            </h2>
            <p style={{ color: 'oklch(55% 0.01 295)', maxWidth: '55ch', lineHeight: 1.7 }}>
              Three core services where we go deepest. See all 18 on the services page.
            </p>
          </ScrollReveal>

          {FEATURED_SERVICES.map((svc, i) => (
            <ScrollReveal key={svc.label} delay={i * 80}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '4rem',
                alignItems: 'center',
                padding: '3.5rem 0',
                borderTop: i === 0 ? '2px solid oklch(15% 0.025 55 / 0.12)' : '2px solid oklch(15% 0.025 55 / 0.12)',
              }}>
                {/* Text block */}
                <div style={{ order: svc.flip ? 2 : 1 }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '.25rem .75rem',
                    background: svc.accent,
                    color: i === 1 ? 'oklch(18% 0.015 55)' : 'oklch(99% 0.006 295)',
                    borderRadius: 9999,
                    fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                    fontWeight: 700, fontSize: '.75rem',
                    letterSpacing: '.08em', textTransform: 'uppercase',
                    marginBottom: '1.25rem',
                    border: '2px solid oklch(15% 0.025 55)',
                    boxShadow: '2px 2px 0 oklch(15% 0.025 55)',
                  }}>
                    {svc.label}
                  </div>
                  <h3 style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                    fontWeight: 900, marginBottom: '1rem', lineHeight: 1.15,
                  }}>
                    {svc.title}
                  </h3>
                  <p style={{
                    color: 'oklch(42% 0.012 55)', lineHeight: 1.8,
                    marginBottom: '2rem', maxWidth: '52ch',
                  }}>
                    {svc.body}
                  </p>
                  <Link
                    href={svc.href}
                    className="btn-ghost"
                    style={{ fontSize: '.95rem' }}
                  >
                    {svc.cta} →
                  </Link>
                </div>

                {/* Image block */}
                <div style={{ order: svc.flip ? 1 : 2 }}>
                  <div style={{
                    borderRadius: 20, overflow: 'hidden',
                    border: '3px solid oklch(15% 0.025 55)',
                    boxShadow: `8px 8px 0 ${svc.accent}`,
                  }}>
                    <Image
                      src={svc.img}
                      alt={svc.imgAlt}
                      width={560}
                      height={400}
                      style={{ width: '100%', height: 400, objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}

          <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '2px solid oklch(15% 0.025 55 / 0.12)' }}>
            <Link href="/services" className="btn-candy btn-candy--accent">
              View All 18 Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="dot-bg" style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '.5rem' }}>
              Getting started is simple
            </h2>
            <p style={{ color: 'oklch(55% 0.01 295)', maxWidth: '50ch', lineHeight: 1.7 }}>
              From first contact to your first shift — most participants are up and running within a week.
            </p>
          </ScrollReveal>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0',
          }}>
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 100}>
                <div style={{
                  padding: '2rem 1.5rem 2rem 0',
                  borderRight: i < STEPS.length - 1 ? '2px dashed oklch(15% 0.025 55 / 0.2)' : 'none',
                  paddingRight: i < STEPS.length - 1 ? '1.5rem' : '0',
                }}>
                  <div className="step-circle" style={{
                    background: step.bg,
                    color: i === 1 ? 'oklch(18% 0.015 55)' : 'oklch(99% 0.006 295)',
                    marginBottom: '1.25rem',
                  }}>
                    {step.num}
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                    fontSize: '1.1rem', fontWeight: 800, marginBottom: '.5rem',
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    color: 'oklch(55% 0.01 295)', fontSize: '.9rem', lineHeight: 1.7,
                    maxWidth: '28ch',
                  }}>
                    {step.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <Link href="/contact" className="btn-candy">Start Your Journey</Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials — editorial ── */}
      <section style={{ padding: '5rem 0', background: 'oklch(99% 0.006 295)' }}>
        <div className="wrap">
          <ScrollReveal>
            <div style={{
              borderTop: '4px solid oklch(68% 0.22 0)',
              paddingTop: '2.5rem',
              marginBottom: '3rem',
            }}>
              <blockquote style={{ margin: 0 }}>
                <p style={{
                  fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 800, lineHeight: 1.3,
                  color: 'oklch(18% 0.015 55)',
                  maxWidth: '26ch',
                  marginBottom: '1.5rem',
                }}>
                  "Modus Care changed my life. My support worker actually listens and helps me
                  achieve the goals I set for myself."
                </p>
                <footer style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: 'oklch(68% 0.22 0)',
                    border: '2px solid oklch(15% 0.025 55)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                    fontWeight: 800, color: 'oklch(99% 0.006 295)', fontSize: '1.1rem',
                  }}>
                    S
                  </div>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                      fontWeight: 700, fontSize: '.95rem',
                    }}>Sarah M.</div>
                    <div style={{ fontSize: '.85rem', color: 'oklch(55% 0.01 295)' }}>
                      NDIS Participant, Melbourne
                    </div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </ScrollReveal>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem',
          }}>
            {[
              {
                initial: 'J',
                name: 'James K.',
                role: "Participant's Father",
                quote: 'Finding the right SIL provider was so stressful until we found Modus Care. The team is professional, caring, and always available when we need them.',
              },
              {
                initial: 'L',
                name: 'Linda T.',
                role: 'Support Coordinator',
                quote: 'I refer my clients to Modus Care with full confidence. Their communication is excellent and they genuinely put participants first.',
              },
            ].map(t => (
              <ScrollReveal key={t.name}>
                <blockquote style={{
                  margin: 0, padding: '1.5rem',
                  border: '2px solid oklch(15% 0.025 55)',
                  borderRadius: 12,
                }}>
                  <p style={{
                    color: 'oklch(34% 0.012 55)', lineHeight: 1.7,
                    marginBottom: '1.25rem', fontStyle: 'italic',
                    fontSize: '.95rem', maxWidth: '55ch',
                  }}>
                    "{t.quote}"
                  </p>
                  <footer style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'oklch(82% 0.18 80)',
                      border: '2px solid oklch(15% 0.025 55)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                      fontWeight: 800, color: 'oklch(18% 0.015 55)', fontSize: '.9rem',
                    }}>
                      {t.initial}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                        fontWeight: 700, fontSize: '.875rem',
                      }}>{t.name}</div>
                      <div style={{ fontSize: '.8rem', color: 'oklch(55% 0.01 295)' }}>
                        {t.role}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── NDIS Band ── */}
      <section style={{
        background: 'oklch(18% 0.015 55)',
        padding: '4rem 0',
        borderTop: '3px solid oklch(15% 0.025 55)',
        borderBottom: '3px solid oklch(15% 0.025 55)',
      }}>
        <div className="wrap">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            alignItems: 'center', gap: '4rem',
          }}>
            <div>
              <h2 style={{
                color: 'oklch(99% 0.006 295)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1rem',
              }}>
                New to the NDIS? We'll guide you through it.
              </h2>
              <p style={{
                color: 'oklch(68% 0.01 295)', lineHeight: 1.8, marginBottom: '2rem',
                maxWidth: '52ch',
              }}>
                Our experienced team helps you understand your plan, maximise your funding, and
                connect with the right supports — at no extra cost.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/ndis" className="btn-candy">Learn About NDIS</Link>
                <Link href="/contact" className="btn-ghost-white">Speak to Us</Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { title: 'Core Supports',     color: 'oklch(68% 0.22 0)',   body: 'Daily living, personal care, and community activities.' },
                { title: 'Capital Supports',  color: 'oklch(82% 0.18 80)',  body: 'Assistive technology, home modifications, and SDA.' },
                { title: 'Capacity Building', color: 'oklch(73% 0.15 185)', body: 'Skills development, therapy, and coordination.' },
                { title: 'Plan Management',   color: 'oklch(45% 0.22 295)', body: 'We manage your NDIS funding administration for you.' },
              ].map(({ title, color, body }) => (
                <div key={title} style={{
                  display: 'flex', gap: '1rem', alignItems: 'flex-start',
                  padding: '.875rem 1rem',
                  border: `2px solid ${color}`,
                  borderRadius: 12,
                  boxShadow: `3px 3px 0 ${color}`,
                }}>
                  <div style={{
                    width: 10, height: 10, minWidth: 10,
                    borderRadius: '50%', background: color,
                    marginTop: '.35rem',
                  }} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                      fontWeight: 700, color, fontSize: '.9rem', marginBottom: '.2rem',
                    }}>
                      {title}
                    </div>
                    <div style={{ color: 'oklch(68% 0.01 295)', fontSize: '.85rem', lineHeight: 1.5 }}>
                      {body}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Locations ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '.5rem' }}>
              Where we operate
            </h2>
            <p style={{ color: 'oklch(55% 0.01 295)', maxWidth: '50ch', lineHeight: 1.7 }}>
              Currently serving Victoria, with NSW and QLD on the way.
            </p>
          </ScrollReveal>

          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1.5rem',
          }}>
            {/* Active — VIC gets more space */}
            <ScrollReveal>
              <div style={{
                border: '2px solid oklch(15% 0.025 55)',
                borderRadius: 20,
                padding: '2rem',
                boxShadow: '6px 6px 0 oklch(73% 0.15 185)',
                background: 'oklch(99% 0.006 295)',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                  background: 'oklch(73% 0.15 185)',
                }} />
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '.375rem',
                  background: 'oklch(73% 0.15 185)',
                  border: '2px solid oklch(15% 0.025 55)',
                  borderRadius: 9999, padding: '.25rem .75rem',
                  fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                  fontWeight: 700, fontSize: '.75rem', letterSpacing: '.06em',
                  textTransform: 'uppercase', marginBottom: '1rem',
                  color: 'oklch(18% 0.015 55)',
                }}>
                  Now open
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                  fontSize: '1.5rem', marginBottom: '.625rem',
                }}>Victoria</h3>
                <p style={{
                  color: 'oklch(55% 0.01 295)', fontSize: '.9rem',
                  lineHeight: 1.7, marginBottom: '1.25rem', maxWidth: '40ch',
                }}>
                  Servicing Melbourne metro and Greater Victoria. Wollert HQ. Accepting new participants now.
                </p>
                <Link href="/contact" className="btn-candy btn-candy--emerald" style={{ fontSize: '.85rem', padding: '.625rem 1.25rem' }}>
                  Get Support in VIC
                </Link>
              </div>
            </ScrollReveal>

            {[
              { state: 'New South Wales', when: 'Launching Q1 2025', desc: 'Register your interest to be among the first participants in NSW.', color: 'oklch(82% 0.18 80)' },
              { state: 'Queensland',      when: 'Planned Q3 2025',   desc: 'Leave your details and we\'ll be in touch when we launch.',          color: 'oklch(68% 0.22 0)' },
            ].map((loc, i) => (
              <ScrollReveal key={loc.state} delay={(i + 1) * 100}>
                <div style={{
                  border: '2px solid oklch(15% 0.025 55)',
                  borderRadius: 20,
                  padding: '2rem',
                  boxShadow: `6px 6px 0 ${loc.color}`,
                  background: 'oklch(99% 0.006 295)',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                    background: loc.color,
                  }} />
                  <div style={{
                    display: 'inline-flex',
                    background: loc.color,
                    border: '2px solid oklch(15% 0.025 55)',
                    borderRadius: 9999, padding: '.25rem .75rem',
                    fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                    fontWeight: 700, fontSize: '.75rem', letterSpacing: '.06em',
                    textTransform: 'uppercase', marginBottom: '1rem',
                    color: 'oklch(18% 0.015 55)',
                  }}>
                    Coming soon
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-outfit, Outfit, sans-serif)',
                    fontSize: '1.25rem', marginBottom: '.375rem',
                  }}>{loc.state}</h3>
                  <p style={{
                    color: 'oklch(55% 0.01 295)', fontSize: '.85rem',
                    lineHeight: 1.6, marginBottom: '1.25rem',
                  }}>{loc.when}. {loc.desc}</p>
                  <Link href="/contact" className="btn-ghost" style={{ fontSize: '.85rem', padding: '.625rem 1.25rem' }}>
                    Register Interest
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '5rem 0',
        background: 'oklch(45% 0.22 295)',
        position: 'relative', overflow: 'hidden',
        borderTop: '3px solid oklch(15% 0.025 55)',
      }}>
        {/* Static poster shape on CTA */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-15%', right: '-5%',
          width: 260, height: 260, borderRadius: '50%',
          background: 'oklch(68% 0.22 0 / 0.18)',
          border: '3px solid oklch(99% 0.006 295 / 0.15)',
          pointerEvents: 'none',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: '-20%', left: '8%',
          width: 180, height: 180,
          background: 'oklch(82% 0.18 80 / 0.15)',
          border: '3px solid oklch(99% 0.006 295 / 0.15)',
          transform: 'rotate(20deg)',
          pointerEvents: 'none',
        }} />

        <div className="wrap" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h2 style={{
            color: 'oklch(99% 0.006 295)',
            fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem',
          }}>
            Ready to live your best life?
          </h2>
          <p style={{
            color: 'oklch(99% 0.006 295 / 0.85)',
            fontSize: '1.15rem', maxWidth: '52ch',
            margin: '0 auto 2.5rem', lineHeight: 1.7,
          }}>
            Get in touch for a free, no-obligation consultation. We'll match you with the right
            supports and workers for your goals.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-candy btn-candy--amber">Book Free Consultation</Link>
            <a href="tel:0450995102" className="btn-ghost-white">0450 995 102</a>
          </div>
        </div>
      </section>
    </>
  )
}
