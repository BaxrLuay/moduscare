import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import Counter from '@/components/Counter'
import Icon from '@/components/Icon'
import Dots from '@/components/Dots'

const STEPS = [
  { num: '01', title: 'Contact us',         body: 'Reach out by phone, email, or our online form. We listen with no obligation.' },
  { num: '02', title: 'Free consultation',  body: 'We meet at a time and place that suits you to understand your goals and NDIS plan.' },
  { num: '03', title: 'Support plan',       body: 'Together we create a personalised plan that matches your funding and aspirations.' },
  { num: '04', title: 'Start your journey', body: 'Your matched support worker begins, and we check in regularly to keep things on track.' },
]

const CATEGORY_LINKS = [
  { href: '/services#daily',         icon: 'daily',        label: 'Daily Living',   count: 7 },
  { href: '/services#accommodation', icon: 'sil',          label: 'Accommodation',  count: 2 },
  { href: '/services#community',     icon: 'community',    label: 'Community',      count: 4 },
  { href: '/services#therapeutic',   icon: 'allied',       label: 'Therapeutic',    count: 3 },
  { href: '/services#coordination',  icon: 'coordination', label: 'Coordination',   count: 2 },
]

const FEATURED_SERVICES = [
  {
    title: 'Supported Independent Living',
    body: "Live in a home that's yours, with the right people around you. We support over 500 participants across Victoria with 24/7 care matched to your goals, not a roster.",
    img: '/brand_assets/people_with_backgrounds/cream background.jpg',
    imgAlt: 'Modus Care participant living independently with support worker',
    cta: 'Explore SIL',
    href: '/services#accommodation',
    flip: false,
  },
  {
    title: 'Daily Living Skills',
    body: 'Cooking, budgeting, personal care, getting to work: the stuff that makes a life run. We build your confidence in the everyday, so independence becomes less effortful over time.',
    img: '/brand_assets/people_with_backgrounds/yellow background.jpg',
    imgAlt: 'Support worker helping participant build daily living skills',
    cta: 'Daily living support',
    href: '/services#daily',
    flip: true,
  },
  {
    title: 'Community Participation',
    body: 'Sport, volunteering, social groups, classes: whatever connects you to your community. Our workers go with you, not in front of you. Your interests lead.',
    img: '/brand_assets/people_with_backgrounds/pink background.jpg',
    imgAlt: 'Participant engaging in community activities with Modus Care support',
    cta: 'Get involved',
    href: '/services#community',
    flip: false,
  },
]

const NDIS_CATEGORIES = [
  { title: 'Core Supports',     dot: 'var(--color-gold)',  body: 'Daily living, personal care, and community activities.' },
  { title: 'Capital Supports',  dot: 'var(--color-leaf)',  body: 'Assistive technology, home modifications, and SDA.' },
  { title: 'Capacity Building', dot: 'var(--color-paper)', body: 'Skills development, therapy, and coordination.' },
  { title: 'Plan Management',   dot: 'oklch(60% 0.08 192)', body: 'We manage your NDIS funding administration for you.' },
]

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="band" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="wrap">
          <div className="split split--hero">
            <div>
              <div className="kicker hero-enter">
                <Dots /> Registered NDIS provider
              </div>
              <h1 className="hero-enter d1">
                Support that puts <span style={{ color: 'var(--color-teal)' }}>you first</span>
              </h1>
              <p className="text-soft hero-enter d2" style={{ fontSize: '1.15rem', maxWidth: '48ch', marginBottom: '2rem' }}>
                Person-centred NDIS support services across Victoria. From daily living to supported
                independent living, we're with you every step of the way.
              </p>
              <div className="hero-enter d3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Link href="/contact" className="btn">Talk to us</Link>
                <Link href="/services" className="btn btn--quiet">Explore services</Link>
                <a href="tel:0450995102" className="nav-phone" style={{ display: 'inline-flex', marginLeft: 0 }}>
                  <Icon name="phone" size={15} /> 0450 995 102
                </a>
              </div>
            </div>

            <div className="hero-enter d2" style={{ position: 'relative', paddingLeft: '1.5rem' }}>
              <div className="shape shape--quarter" aria-hidden="true" style={{ left: 0, bottom: -8, zIndex: 0 }} />
              <div className="shape shape--dot" aria-hidden="true" style={{ right: '4%', top: -18, zIndex: 0 }} />
              <div className="arch" style={{ position: 'relative', zIndex: 1, aspectRatio: '4 / 4.4', maxWidth: 460, marginLeft: 'auto' }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/cream background.jpg"
                  alt="Modus Care participant with their support worker, smiling"
                  width={580}
                  height={640}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services overview ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ marginBottom: '.5rem' }}>What we do</h2>
                <p className="text-soft" style={{ maxWidth: '55ch', margin: 0 }}>
                  Eighteen registered NDIS supports across five areas. Three of them are where we go deepest.
                </p>
              </div>
              <Link href="/services" className="btn btn--quiet btn--sm">
                All 18 services <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="cat-strip" style={{ marginBottom: '1.5rem' }}>
              {CATEGORY_LINKS.map(cat => (
                <Link key={cat.href} href={cat.href} className="cat-pill">
                  <Icon name={cat.icon} size={18} />
                  {cat.label} <small>{cat.count}</small>
                </Link>
              ))}
            </div>
          </ScrollReveal>

          {FEATURED_SERVICES.map((svc, i) => (
            <ScrollReveal key={svc.title} delay={i * 80}>
              <div className={`feature-row${svc.flip ? ' feature-row--flip' : ''}`}>
                <div>
                  <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, marginBottom: '1rem' }}>
                    {svc.title}
                  </h3>
                  <p className="text-soft" style={{ maxWidth: '52ch', marginBottom: '1.75rem' }}>
                    {svc.body}
                  </p>
                  <Link href={svc.href} className="btn btn--quiet btn--sm">
                    {svc.cta} <Icon name="arrow" size={16} />
                  </Link>
                </div>
                <div className="arch--low" style={{ aspectRatio: '10 / 7' }}>
                  <Image src={svc.img} alt={svc.imgAlt} width={560} height={400} />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Getting started is simple</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              From first contact to your first shift, most participants are up and running within a week.
            </p>
          </ScrollReveal>

          <div className="journey">
            <svg className="journey-connector" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 20 C 120 -8, 240 44, 375 20 S 630 -8, 750 20 S 940 40, 1000 20"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeDasharray="1 8" strokeLinecap="round"
              />
            </svg>
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 100}>
                <div>
                  <div className="journey-num">{step.num}</div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '.5rem' }}>{step.title}</h3>
                  <p className="text-soft" style={{ fontSize: '.92rem', maxWidth: '28ch', margin: 0 }}>{step.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <Link href="/contact" className="btn">Start your journey</Link>
          </div>
        </div>
      </section>

      {/* ── Proof: quotes + stats ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <ScrollReveal>
            <div className="quote-rule" />
            <blockquote style={{ margin: '0 0 3rem' }}>
              <p className="quote-lede">
                "Modus Care changed my life. My support worker actually listens and helps me
                achieve the goals I set for myself."
              </p>
              <footer style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="quote-avatar">S</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '.95rem' }}>Sarah M.</div>
                  <div className="text-soft" style={{ fontSize: '.85rem' }}>NDIS Participant, Melbourne</div>
                </div>
              </footer>
            </blockquote>
          </ScrollReveal>

          <div className="split" style={{ alignItems: 'start', gap: '2rem', marginBottom: '3.5rem' }}>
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
                <blockquote style={{ margin: 0, borderTop: '1px solid var(--color-mist)', paddingTop: '1.5rem' }}>
                  <p className="text-soft" style={{ lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '.98rem', maxWidth: '55ch' }}>
                    "{t.quote}"
                  </p>
                  <footer style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                    <span className="quote-avatar" style={{ width: 36, height: 36, fontSize: '.9rem' }}>{t.initial}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '.875rem' }}>{t.name}</div>
                      <div className="text-soft" style={{ fontSize: '.8rem' }}>{t.role}</div>
                    </div>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="stats-sentence" style={{ margin: 0 }}>
              <strong><Counter target={500} />+</strong> participants supported across Victoria,{' '}
              <strong><Counter target={18} /></strong> registered services, a team available{' '}
              <strong>7 days</strong>, and a <strong><Counter target={98} />%</strong> satisfaction rate.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── About preview ── */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <ScrollReveal>
              <div style={{ position: 'relative', paddingRight: '1.5rem' }}>
                <div className="shape shape--quarter" aria-hidden="true" style={{ right: 0, top: -10, transform: 'rotate(90deg)', width: 90, height: 90, background: 'var(--color-gold-soft)' }} />
                <div className="arch" style={{ position: 'relative', zIndex: 1, aspectRatio: '4 / 4.2', maxWidth: 440 }}>
                  <Image
                    src="/brand_assets/people_with_backgrounds/green background.jpg"
                    alt="Modus Care team working with participants in Victoria"
                    width={560}
                    height={600}
                  />
                </div>
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={100}>
                <h2 style={{ marginBottom: '1rem' }}>
                  Changing lives through <span style={{ color: 'var(--color-teal)' }}>genuine care</span>
                </h2>
                <p className="text-soft" style={{ marginBottom: '1.25rem', lineHeight: 1.8, maxWidth: '60ch' }}>
                  Founded with a simple belief: that every person with disability deserves support
                  that truly sees them. Modus Care was built to do things differently: smaller,
                  more attentive teams, workers who stay, and plans that flex as your life does.
                </p>
                <p className="text-soft" style={{ marginBottom: '2rem', lineHeight: 1.8, maxWidth: '60ch' }}>
                  Based in Wollert, we serve participants across Melbourne and regional Victoria
                  with 18 registered NDIS support services and over 500 people supported to date.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
                  {[
                    'Registered NDIS provider across Victoria',
                    'Support workers with lived experience',
                    'Available 7 days, including public holidays',
                    'Culturally diverse, multilingual team',
                  ].map(text => (
                    <div key={text} className="check-row">
                      <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/about" className="btn btn--quiet">Our story</Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── NDIS band ── */}
      <section className="band band--teal">
        <div className="wrap">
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {NDIS_CATEGORIES.map(({ title, dot, body }) => (
                <div key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ width: 10, height: 10, minWidth: 10, borderRadius: 999, background: dot, marginTop: '.5rem' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.05rem', marginBottom: '.2rem' }}>
                      {title}
                    </div>
                    <div className="text-soft" style={{ fontSize: '.92rem', lineHeight: 1.6 }}>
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
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Where we operate</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Currently serving Victoria, with NSW and QLD on the way.
            </p>
          </ScrollReveal>

          <div className="loc-grid">
            <ScrollReveal>
              <div className="card" style={{ height: '100%', padding: '2rem' }}>
                <div className="loc-chip" style={{ color: 'var(--color-leaf-deep)' }}>Now open</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '.625rem' }}>Victoria</h3>
                <p className="text-soft" style={{ fontSize: '.92rem', lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '40ch' }}>
                  Servicing Melbourne metro and Greater Victoria. Wollert HQ. Accepting new participants now.
                </p>
                <Link href="/contact" className="btn btn--sm">Get support in VIC</Link>
              </div>
            </ScrollReveal>

            {[
              { state: 'New South Wales', when: 'Launching Q1 2025', desc: 'Register your interest to be among the first participants in NSW.' },
              { state: 'Queensland',      when: 'Planned Q3 2025',   desc: "Leave your details and we'll be in touch when we launch." },
            ].map((loc, i) => (
              <ScrollReveal key={loc.state} delay={(i + 1) * 100}>
                <div className="card" style={{ height: '100%', padding: '2rem' }}>
                  <div className="loc-chip text-soft">Coming soon</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '.375rem' }}>{loc.state}</h3>
                  <p className="text-soft" style={{ fontSize: '.88rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {loc.when}. {loc.desc}
                  </p>
                  <Link href="/contact" className="btn btn--quiet btn--sm">Register interest</Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band band--ink" style={{ position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: '2.5rem', right: '6%', display: 'flex', gap: 12, opacity: .5 }}>
          <span style={{ width: 20, height: 20, borderRadius: 999, background: 'var(--color-teal)' }} />
          <span style={{ width: 20, height: 20, borderRadius: 999, background: 'var(--color-gold)' }} />
          <span style={{ width: 20, height: 20, borderRadius: 999, background: 'var(--color-leaf)' }} />
        </div>
        <div className="wrap" style={{ textAlign: 'center', position: 'relative' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>
            Ready to live your best life?
          </h2>
          <p className="text-soft" style={{ fontSize: '1.15rem', maxWidth: '52ch', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Get in touch for a free, no-obligation consultation. We'll match you with the right
            supports and workers for your goals.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn--gold">Book a free consultation</Link>
            <a href="tel:0450995102" className="btn btn--ondark">0450 995 102</a>
          </div>
        </div>
      </section>
    </>
  )
}
