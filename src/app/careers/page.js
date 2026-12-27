import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Accordion from '@/components/Accordion'
import ScrollReveal from '@/components/ScrollReveal'
import Icon from '@/components/Icon'
import CheckList from '@/components/CheckList'
import PageHero from '@/components/PageHero'
import ApplicationForm from './ApplicationForm'
import { JOBS } from '@/data/jobs'

export const metadata = {
  title: 'Careers – Modus Care',
  description: 'Join Modus Care. Open roles for disability support workers, support coordinators and allied health professionals across Melbourne and Wollert.',
}

const WHY_JOIN = [
  { icon: 'wallet',   title: 'Fair, clear pay',    body: 'Pay that reflects your qualifications and experience, explained before you start.' },
  { icon: 'calendar', title: 'A proper start',     body: 'Get to know the role and the people you will support before you work on your own.' },
  { icon: 'clock',    title: 'Hours that fit',     body: "Tell us when you can work, and we'll look for shifts that suit you." },
  { icon: 'heart',    title: 'Work you can see',   body: 'A meal cooked, a bus caught, a goal reached. You are there when it happens.' },
  { icon: 'sprout',   title: 'Room to grow',       body: "Want to take on more? Tell us, and we'll work out the next step together." },
  { icon: 'users',    title: 'People who listen',  body: 'Ask questions, raise worries, share ideas. You will get a straight answer.' },
]

const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
const roleCount = COUNT_WORDS[JOBS.length] ?? String(JOBS.length)

function JobDetail({ job }) {
  return (
    <div>
      <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1rem', maxWidth: '70ch' }}>{job.intro}</p>
      {job.responsibilities && (
        <>
          <p className="form-heading" style={{ marginBottom: '.5rem' }}>Key responsibilities</p>
          <CheckList items={job.responsibilities} gap=".4rem" fontSize=".92rem" style={{ marginBottom: '1rem' }} />
        </>
      )}
      <p className="form-heading" style={{ marginBottom: '.5rem' }}>Requirements</p>
      <CheckList items={job.requirements} gap=".4rem" fontSize=".92rem" style={{ marginBottom: '1.5rem' }} />
      <Link href={`/careers?role=${job.slug}#apply`} className="btn">
        Apply for this role
      </Link>
    </div>
  )
}

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        title="Join the Modus Care team"
        titleWidth="16ch"
        lede="Be part of a team that makes a real difference every day. We're looking for passionate, dedicated people who want to build meaningful careers in disability support."
        tone="coral"
        flip
        image={{
          src: '/photos/support-chat-hd.jpg',
          alt: 'A smiling older man in glasses chatting from his couch at home',
          width: 2400, height: 1600, position: '62% center',
        }}
      >
        <a href="#roles" className="btn" style={{ marginTop: '2rem' }}>
          See {roleCount.toLowerCase()} open roles
        </a>
      </PageHero>

      {/* ── Why join ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>More than just a job</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Six good reasons to work with us.
            </p>
          </ScrollReveal>
          <div className="mosaic">
            {WHY_JOIN.map(item => (
              <div key={item.title}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.75rem' }}>
                  <Icon name={item.icon} size={22} className="text-soft" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{item.title}</h3>
                </div>
                <p className="text-soft" style={{ fontSize: '.95rem', lineHeight: 1.7, margin: 0 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open positions ── */}
      <section id="roles" className="band band--cloud">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Current opportunities</h2>
            <p className="text-soft" style={{ margin: 0 }}>{roleCount} open roles across Melbourne and Wollert.</p>
          </div>
          <Accordion
            items={JOBS.map(job => ({
              title: (
                <span className="job-title-row">
                  <span>{job.title}</span>
                  <span className="job-type">{job.type}</span>
                  <span className="job-loc text-soft">
                    <Icon name="pin" size={14} /> {job.location}
                  </span>
                </span>
              ),
              content: <JobDetail job={job} />,
            }))}
          />
        </div>
      </section>

      {/* ── Application form ── */}
      <section id="apply" className="band">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>Submit your application</h2>
            <p className="text-soft" style={{ maxWidth: '52ch', margin: 0, lineHeight: 1.7 }}>
              All applications are reviewed within 3 business days. Shortlisted candidates will be
              contacted for a phone or video interview.
            </p>
          </div>
          <div className="card" style={{ padding: 'clamp(1.25rem, 4vw, 2rem)' }}>
            <Suspense fallback={null}>
              <ApplicationForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* ── Culture ── */}
      <section className="band band--cloud">
        <div className="wrap">
          <div className="split">
            <ScrollReveal>
              <h2 style={{ marginBottom: '1.25rem' }}>
                A place where <span style={{ color: 'var(--color-teal)' }}>you belong</span>
              </h2>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Modus Care is a place where diverse backgrounds, experiences, and perspectives are
                celebrated. We're committed to building a workplace where every team member feels
                valued, supported, and able to thrive.
              </p>
              <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '2rem' }}>
                Our culture is built on open communication, continuous learning, and genuine care,
                for participants and for each other. When you join Modus Care, you're not just
                getting a job. You're joining a community.
              </p>
              <CheckList items={[
                'You can be yourself at work',
                'Your ideas are heard and used',
                'Honest feedback, given kindly',
                'Time to talk after a tough shift',
              ]} />
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="arch" style={{ aspectRatio: '4 / 4.2', maxWidth: 440, marginLeft: 'auto' }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/red background.jpg"
                  alt="A man in dark glasses and an orange polo, chin resting on his hand"
                  width={560}
                  height={600}
                  style={{ objectPosition: 'center 15%' }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="band band--teal">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Don't see the right role?</h2>
          <p className="text-soft" style={{ maxWidth: '48ch', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            We're always looking for great people. Send us your CV through the application form
            and we'll keep you in mind for future opportunities.
          </p>
          <Link href="/careers?role=other#apply" className="btn btn--gold">Express interest</Link>
        </div>
      </section>
    </>
  )
}
