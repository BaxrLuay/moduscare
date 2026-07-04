'use client'
import { useState, useContext } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Accordion from '@/components/Accordion'
import ScrollReveal from '@/components/ScrollReveal'
import { ToastContext } from '@/components/Providers'

const WHY_JOIN = [
  { icon: '💰', color: '#FF6B9D', title: 'Competitive Pay',       body: 'Industry-leading rates, with pay increases tied to qualifications and tenure.' },
  { icon: '📚', color: '#FFC947', title: 'Paid Training',          body: 'All mandatory training, NDIS inductions, and first aid renewals are fully funded.' },
  { icon: '🕐', color: '#7B2FBE', title: 'Flexible Shifts',        body: 'Choose the days and hours that work around your life — we roster to your availability.' },
  { icon: '❤️', color: '#2EC4B6', title: 'Meaningful Work',        body: 'Make a genuine difference in people\'s lives every single shift.' },
  { icon: '🌱', color: '#FF6B9D', title: 'Career Growth',          body: 'Clear pathways to senior support worker, team leader, and coordinator roles.' },
  { icon: '👥', color: '#FFC947', title: 'Supportive Culture',     body: 'A team that has your back — regular check-ins, debriefs, and a 24/7 support line.' },
]

const JOBS = [
  {
    title: 'Disability Support Worker',
    type: 'Part-time / Casual',
    location: 'Melbourne Metro & Wollert',
    color: '#FF6B9D',
    content: (
      <div>
        <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1rem' }}>
          Join our frontline team delivering high-quality, person-centred support to NDIS participants across Melbourne. As a Disability Support Worker, you'll assist participants with daily living, community access, personal care, and more.
        </p>
        <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.5rem' }}>Key Responsibilities</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1rem' }}>
          {['Assist with personal care, hygiene, and daily routines', 'Support community participation and social activities', 'Implement individual support plans and document outcomes', 'Transport participants to appointments and activities', 'Communicate with families, coordinators, and the team'].map(d => (
            <div key={d} className="check-row"><span className="check-icon">✓</span><span style={{ fontSize: '.9rem' }}>{d}</span></div>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.5rem' }}>Requirements</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
          {['Current WWCC (Working with Children Check)', 'NDIS Worker Screening Check', 'Certificate III/IV in Individual Support (or working towards)', 'Valid Australian driver\'s licence', 'First Aid & CPR certification (or willingness to obtain)'].map(r => (
            <div key={r} className="check-row"><span className="check-icon" style={{ background: '#FF6B9D' }}>✓</span><span style={{ fontSize: '.9rem' }}>{r}</span></div>
          ))}
        </div>
        <a href="#apply" className="btn-candy">Apply Now</a>
      </div>
    ),
  },
  {
    title: 'Support Coordinator',
    type: 'Full-time',
    location: 'Wollert (Hybrid)',
    color: '#7B2FBE',
    content: (
      <div>
        <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1rem' }}>
          As a Support Coordinator you'll help NDIS participants understand and implement their plans, connect with providers, and build capacity. This is a highly rewarding role that combines case management, advocacy, and relationship-building.
        </p>
        <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.5rem' }}>Requirements</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
          {['Minimum 2 years in NDIS support coordination', 'Tertiary qualification in Social Work, Disability, or related field', 'Excellent knowledge of NDIS plans and funding categories', 'NDIS Worker Screening Check + WWCC', 'Strong written and verbal communication skills'].map(r => (
            <div key={r} className="check-row"><span className="check-icon" style={{ background: '#7B2FBE' }}>✓</span><span style={{ fontSize: '.9rem' }}>{r}</span></div>
          ))}
        </div>
        <a href="#apply" className="btn-candy btn-candy--accent">Apply Now</a>
      </div>
    ),
  },
  {
    title: 'Occupational Therapist',
    type: 'Part-time / Contractor',
    location: 'Melbourne Metro',
    color: '#2EC4B6',
    content: (
      <div>
        <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1rem' }}>
          We're seeking an AHPRA-registered Occupational Therapist to join our allied health team. You'll conduct functional capacity assessments, AT recommendations, home modifications, and therapeutic programs for NDIS participants.
        </p>
        <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.5rem' }}>Requirements</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
          {['Current AHPRA registration as OT', 'Experience writing NDIS functional capacity assessments', 'Knowledge of AT Scheme and housing assessment processes', 'NDIS Worker Screening Check', 'ABN (for contractor arrangement)'].map(r => (
            <div key={r} className="check-row"><span className="check-icon" style={{ background: '#2EC4B6' }}>✓</span><span style={{ fontSize: '.9rem' }}>{r}</span></div>
          ))}
        </div>
        <a href="#apply" className="btn-candy btn-candy--emerald">Apply Now</a>
      </div>
    ),
  },
  {
    title: 'Behaviour Support Practitioner',
    type: 'Full-time',
    location: 'Wollert (Travel Required)',
    color: '#FFC947',
    content: (
      <div>
        <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1rem' }}>
          Develop and implement Behaviour Support Plans for NDIS participants using positive behaviour support principles. Work closely with participants, families, and support teams to understand and reduce behaviours of concern.
        </p>
        <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.5rem' }}>Requirements</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
          {['NDIS Commission registration as Behaviour Support Practitioner', 'Tertiary qualification in Psychology, Social Work, or Behaviour Analysis', 'Experience writing NDIS Behaviour Support Plans', 'Proficiency in positive behaviour support frameworks', 'NDIS Worker Screening Check + WWCC'].map(r => (
            <div key={r} className="check-row"><span className="check-icon" style={{ background: '#FFC947', color: '#1a1a2e' }}>✓</span><span style={{ fontSize: '.9rem' }}>{r}</span></div>
          ))}
        </div>
        <a href="#apply" className="btn-candy btn-candy--amber">Apply Now</a>
      </div>
    ),
  },
]

const CERTS = ['Certificate III in Individual Support', 'Certificate IV in Disability', 'First Aid & CPR', 'NDIS Worker Orientation Module', 'Working with Children Check', 'NDIS Worker Screening Check', 'Driver\'s Licence']

function ApplicationForm() {
  const [loading, setLoading] = useState(false)
  const toast = useContext(ToastContext)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    e.target.reset()
    toast?.showToast('Application received! We\'ll be in touch within 3 business days.', 'success')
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
        <label className="input-label">Certifications (tick all that apply)</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '.625rem', marginTop: '.5rem' }}>
          {CERTS.map(cert => (
            <label key={cert} style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.875rem', cursor: 'pointer' }}>
              <input type="checkbox" name="cert" value={cert} style={{ width: 16, height: 16 }} />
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
        <button type="submit" className="btn-candy btn-candy--accent" disabled={loading}>
          {loading ? 'Submitting Application…' : 'Submit Application'}
        </button>
      </div>
    </form>
  )
}

export default function CareersPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{ background: '#1a1a2e', padding: '5rem 0 4rem', borderBottom: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="section-label" style={{ display: 'inline-flex', background: '#FF6B9D', color: '#fff', borderColor: '#FF6B9D', marginBottom: '1.5rem' }}>
            🚀 We're Hiring!
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem,5vw,3.75rem)', marginBottom: '1.25rem' }}>
            Join the <span style={{ color: '#FFC947' }}>Modus Care</span> team
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: 600, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Be part of a team that makes a real difference every day. We're looking for passionate, dedicated people who want to build meaningful careers in disability support.
          </p>
          <a href="#apply" className="btn-candy">View Open Roles</a>
        </div>
      </section>

      {/* ── Why Join ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Why Work With Us</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>More than just a job</h2>
          </ScrollReveal>
          <div className="grid-3">
            {WHY_JOIN.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 80} pop>
                <div className="card">
                  <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{item.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.1rem', color: item.color, marginBottom: '.5rem' }}>{item.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '.9rem', lineHeight: 1.7 }}>{item.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb', borderBottom: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Open Positions</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Current opportunities</h2>
          </div>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <Accordion
              items={JOBS.map(job => ({
                title: (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <span>{job.title}</span>
                    <span className="badge" style={{ fontSize: '.65rem', background: job.color + '18', borderColor: job.color, color: job.color }}>{job.type}</span>
                    <span style={{ fontSize: '.8rem', color: '#6b7280', marginLeft: 'auto' }}>📍 {job.location}</span>
                  </div>
                ),
                content: job.content,
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── Application Form ── */}
      <section id="apply" className="dot-bg" style={{ padding: '5rem 0' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Apply Now</div>
            <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)' }}>Submit your application</h2>
            <p style={{ color: '#6b7280', maxWidth: 500, margin: '.75rem auto 0', lineHeight: 1.7 }}>
              All applications are reviewed within 3 business days. Shortlisted candidates will be contacted for a phone or video interview.
            </p>
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div className="card sh-vi" style={{ padding: '2rem' }}>
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Culture ── */}
      <section style={{ padding: '5rem 0', background: '#fff', borderTop: '2px solid #e5e7eb' }}>
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <ScrollReveal>
              <div className="section-label">Our Culture</div>
              <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1.25rem' }}>
                A place where <span style={{ color: '#7B2FBE' }}>you belong</span>
              </h2>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Modus Care is a place where diverse backgrounds, experiences, and perspectives are celebrated. We're committed to building a workplace where every team member feels valued, supported, and able to thrive.
              </p>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem' }}>
                Our culture is built on open communication, continuous learning, and genuine care — for participants and for each other. When you join Modus Care, you're not just getting a job. You're joining a community.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                {['Inclusive, diverse team environment', 'Regular team events and celebrations', 'Employee Assistance Program (EAP)', '24/7 on-call support for workers in the field'].map(item => (
                  <div key={item} className="check-row">
                    <span className="check-icon">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div style={{ borderRadius: 24, overflow: 'hidden', border: '3px solid #1a1a2e', boxShadow: '8px 8px 0 #7B2FBE' }}>
                <Image
                  src="/brand_assets/people_with_backgrounds/red background.jpg"
                  alt="Modus Care team culture"
                  width={560}
                  height={400}
                  style={{ width: '100%', height: 400, objectFit: 'cover' }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#7B2FBE', padding: '4rem 0', borderTop: '3px solid #1a1a2e' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem,3vw,2.5rem)', marginBottom: '1rem' }}>
            Don't see the right role?
          </h2>
          <p style={{ color: 'rgba(255,255,255,.8)', maxWidth: 480, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            We're always looking for great people. Send us your CV and a cover letter and we'll keep you in mind for future opportunities.
          </p>
          <a href="#apply" className="btn-candy btn-candy--amber">Express Interest</a>
        </div>
      </section>
    </>
  )
}
