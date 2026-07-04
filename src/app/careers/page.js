'use client'
import { useState, useContext } from 'react'
import Image from 'next/image'
import Accordion from '@/components/Accordion'
import ScrollReveal from '@/components/ScrollReveal'
import Icon from '@/components/Icon'
import Dots from '@/components/Dots'
import { ToastContext } from '@/components/Providers'

const WHY_JOIN = [
  { icon: 'wallet',   title: 'Competitive pay',    body: 'Industry-leading rates, with pay increases tied to qualifications and tenure.' },
  { icon: 'calendar', title: 'Paid training',      body: 'All mandatory training, NDIS inductions, and first aid renewals are fully funded.' },
  { icon: 'clock',    title: 'Flexible shifts',    body: 'Choose the days and hours that work around your life. We roster to your availability.' },
  { icon: 'heart',    title: 'Meaningful work',    body: "Make a genuine difference in people's lives every single shift." },
  { icon: 'sprout',   title: 'Career growth',      body: 'Clear pathways to senior support worker, team leader, and coordinator roles.' },
  { icon: 'users',    title: 'Supportive culture', body: 'A team that has your back: regular check-ins, debriefs, and a 24/7 support line.' },
]

function JobDetail({ intro, responsibilities, requirements }) {
  return (
    <div>
      <p className="text-soft" style={{ lineHeight: 1.8, marginBottom: '1rem' }}>{intro}</p>
      {responsibilities && (
        <>
          <p className="form-heading" style={{ marginBottom: '.5rem' }}>Key responsibilities</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1rem' }}>
            {responsibilities.map(d => (
              <div key={d} className="check-row">
                <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
                <span style={{ fontSize: '.92rem' }}>{d}</span>
              </div>
            ))}
          </div>
        </>
      )}
      <p className="form-heading" style={{ marginBottom: '.5rem' }}>Requirements</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
        {requirements.map(r => (
          <div key={r} className="check-row">
            <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
            <span style={{ fontSize: '.92rem' }}>{r}</span>
          </div>
        ))}
      </div>
      <a href="#apply" className="btn">Apply now</a>
    </div>
  )
}

const JOBS = [
  {
    title: 'Disability Support Worker',
    type: 'Part-time / Casual',
    location: 'Melbourne Metro & Wollert',
    content: (
      <JobDetail
        intro="Join our frontline team delivering high-quality, person-centred support to NDIS participants across Melbourne. As a Disability Support Worker, you'll assist participants with daily living, community access, personal care, and more."
        responsibilities={[
          'Assist with personal care, hygiene, and daily routines',
          'Support community participation and social activities',
          'Implement individual support plans and document outcomes',
          'Transport participants to appointments and activities',
          'Communicate with families, coordinators, and the team',
        ]}
        requirements={[
          'Current WWCC (Working with Children Check)',
          'NDIS Worker Screening Check',
          'Certificate III/IV in Individual Support (or working towards)',
          "Valid Australian driver's licence",
          'First Aid & CPR certification (or willingness to obtain)',
        ]}
      />
    ),
  },
  {
    title: 'Support Coordinator',
    type: 'Full-time',
    location: 'Wollert (Hybrid)',
    content: (
      <JobDetail
        intro="As a Support Coordinator you'll help NDIS participants understand and implement their plans, connect with providers, and build capacity. This is a highly rewarding role that combines case management, advocacy, and relationship-building."
        requirements={[
          'Minimum 2 years in NDIS support coordination',
          'Tertiary qualification in Social Work, Disability, or related field',
          'Excellent knowledge of NDIS plans and funding categories',
          'NDIS Worker Screening Check + WWCC',
          'Strong written and verbal communication skills',
        ]}
      />
    ),
  },
  {
    title: 'Occupational Therapist',
    type: 'Part-time / Contractor',
    location: 'Melbourne Metro',
    content: (
      <JobDetail
        intro="We're seeking an AHPRA-registered Occupational Therapist to join our allied health team. You'll conduct functional capacity assessments, AT recommendations, home modifications, and therapeutic programs for NDIS participants."
        requirements={[
          'Current AHPRA registration as OT',
          'Experience writing NDIS functional capacity assessments',
          'Knowledge of AT Scheme and housing assessment processes',
          'NDIS Worker Screening Check',
          'ABN (for contractor arrangement)',
        ]}
      />
    ),
  },
  {
    title: 'Behaviour Support Practitioner',
    type: 'Full-time',
    location: 'Wollert (Travel Required)',
    content: (
      <JobDetail
        intro="Develop and implement Behaviour Support Plans for NDIS participants using positive behaviour support principles. Work closely with participants, families, and support teams to understand and reduce behaviours of concern."
        requirements={[
          'NDIS Commission registration as Behaviour Support Practitioner',
          'Tertiary qualification in Psychology, Social Work, or Behaviour Analysis',
          'Experience writing NDIS Behaviour Support Plans',
          'Proficiency in positive behaviour support frameworks',
          'NDIS Worker Screening Check + WWCC',
        ]}
      />
    ),
  },
]

const CERTS = ['Certificate III in Individual Support', 'Certificate IV in Disability', 'First Aid & CPR', 'NDIS Worker Orientation Module', 'Working with Children Check', 'NDIS Worker Screening Check', "Driver's Licence"]

function ApplicationForm() {
  const [loading, setLoading] = useState(false)
  const toast = useContext(ToastContext)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    e.target.reset()
    toast?.showToast("Application received! We'll be in touch within 3 business days.", 'success')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid-2" style={{ gap: '1.25rem' }}>
        <div>
          <label className="input-label" htmlFor="app-fname">First Name *</label>
          <input id="app-fname" className="input-field" required />
        </div>
        <div>
          <label className="input-label" htmlFor="app-lname">Last Name *</label>
          <input id="app-lname" className="input-field" required />
        </div>
        <div>
          <label className="input-label" htmlFor="app-email">Email *</label>
          <input id="app-email" type="email" className="input-field" required />
        </div>
        <div>
          <label className="input-label" htmlFor="app-phone">Phone *</label>
          <input id="app-phone" type="tel" className="input-field" required />
        </div>
        <div>
          <label className="input-label" htmlFor="app-position">Position Applying For *</label>
          <select id="app-position" className="input-field" required>
            <option value="">Select a role…</option>
            {JOBS.map(j => <option key={j.title} value={j.title}>{j.title}</option>)}
            <option value="other">Other / General Expression of Interest</option>
          </select>
        </div>
        <div>
          <label className="input-label" htmlFor="app-rights">Work Rights *</label>
          <select id="app-rights" className="input-field" required>
            <option value="">Select…</option>
            <option>Australian Citizen</option>
            <option>Permanent Resident</option>
            <option>Temporary Visa (work rights)</option>
          </select>
        </div>
        <div>
          <label className="input-label" htmlFor="app-start">Available Start Date</label>
          <input id="app-start" type="date" className="input-field" />
        </div>
        <div>
          <label className="input-label" htmlFor="app-linkedin">LinkedIn Profile URL</label>
          <input id="app-linkedin" type="url" className="input-field" placeholder="https://linkedin.com/in/..." />
        </div>
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <span className="input-label">Certifications (tick all that apply)</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '.625rem', marginTop: '.5rem' }}>
          {CERTS.map(cert => (
            <label key={cert} style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.875rem', cursor: 'pointer' }}>
              <input type="checkbox" name="cert" value={cert} />
              {cert}
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <label className="input-label" htmlFor="app-cover">Cover Letter / Tell Us About Yourself *</label>
        <textarea
          id="app-cover"
          className="input-field"
          rows={6}
          required
          style={{ resize: 'vertical' }}
          placeholder="Tell us why you want to work in disability support and what makes you a great fit for Modus Care…"
        />
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Submitting application…' : 'Submit application'}
        </button>
      </div>
    </form>
  )
}

export default function CareersPage() {
  return (
    <>
      {/* ── Page hero ── */}
      <section className="band--ink" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5rem)' }}>
        <div className="wrap">
          <p className="kicker" style={{ marginBottom: '.75rem' }}><Dots /> We're hiring</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', marginBottom: '1rem', maxWidth: '16ch' }}>
            Join the Modus Care team
          </h1>
          <p className="text-soft" style={{ fontSize: '1.1rem', maxWidth: '58ch', margin: '0 0 2rem', lineHeight: 1.7 }}>
            Be part of a team that makes a real difference every day. We're looking for passionate,
            dedicated people who want to build meaningful careers in disability support.
          </p>
          <a href="#roles" className="btn btn--gold">View open roles</a>
        </div>
      </section>

      {/* ── Why join ── */}
      <section className="band">
        <div className="wrap">
          <ScrollReveal style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '.5rem' }}>More than just a job</h2>
            <p className="text-soft" style={{ maxWidth: '50ch', margin: 0 }}>
              Six reasons our support workers stay.
            </p>
          </ScrollReveal>
          <div className="mosaic">
            {WHY_JOIN.map(item => (
              <div key={item.title}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.75rem' }}>
                  <Icon name={item.icon} size={22} className="text-soft" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{item.title}</h3>
                </div>
                <p className="text-soft" style={{ fontSize: '.92rem', lineHeight: 1.7, margin: 0 }}>{item.body}</p>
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
            <p className="text-soft" style={{ margin: 0 }}>Four open roles across Melbourne and Wollert.</p>
          </div>
          <Accordion
            items={JOBS.map(job => ({
              title: (
                <span style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', width: '100%' }}>
                  <span>{job.title}</span>
                  <span style={{ color: 'var(--color-teal-deep)', fontSize: '.8rem', fontWeight: 600 }}>{job.type}</span>
                  <span className="text-soft" style={{ fontSize: '.8rem', marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '.35rem', fontWeight: 500 }}>
                    <Icon name="pin" size={14} /> {job.location}
                  </span>
                </span>
              ),
              content: job.content,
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
          <div className="card" style={{ padding: '2rem' }}>
            <ApplicationForm />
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                {[
                  'Inclusive, diverse team environment',
                  'Regular team events and celebrations',
                  'Employee Assistance Program (EAP)',
                  '24/7 on-call support for workers in the field',
                ].map(item => (
                  <div key={item} className="check-row">
                    <span className="check-icon"><Icon name="check" size={11} strokeWidth={2.5} /></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="arch" style={{ aspectRatio: '4 / 4.2', maxWidth: 440, marginLeft: 'auto' }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/red background.jpg"
                  alt="A Modus Care team member at work"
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
            We're always looking for great people. Send us your CV and a cover letter and we'll
            keep you in mind for future opportunities.
          </p>
          <a href="#apply" className="btn btn--gold">Express interest</a>
        </div>
      </section>
    </>
  )
}
