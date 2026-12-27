'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Field, CheckGroup, FormShell } from '@/components/FormKit'
import { JOBS } from '@/data/jobs'
import { MAX_UPLOAD_MB } from '@/lib/formLimits'

const CERTS = [
  'Certificate III in Individual Support',
  'Certificate IV in Disability',
  'First aid and CPR',
  'NDIS Worker Orientation Module',
  'Working with Children Check',
  'NDIS Worker Screening Check',
  "Driver's licence",
]

// "Apply now" on a role links to ?role=<slug>#apply, which pre-selects it.
export default function ApplicationForm() {
  const role = useSearchParams().get('role')
  const [position, setPosition] = useState('')

  useEffect(() => {
    if (role === 'other' || JOBS.some(j => j.slug === role)) setPosition(role)
  }, [role])

  return (
    <FormShell
      name="job-application"
      submitLabel="Submit application"
      busyLabel="Submitting application…"
      successTitle="Application received. Thank you."
      successBody="We review every application within 3 business days and will contact you either way."
    >
      <div className="grid-2">
        <Field label="First name" id="app-fname" autoComplete="given-name" required />
        <Field label="Last name"  id="app-lname" autoComplete="family-name" required />
        <Field label="Email" id="app-email" type="email" autoComplete="email" required />
        <Field label="Phone" id="app-phone" type="tel" autoComplete="tel" required />
        <Field label="Position" id="app-position" required>
          <select
            id="app-position"
            name="app-position"
            className="input-field"
            required
            value={position}
            onChange={e => setPosition(e.target.value)}
          >
            <option value="">Select a role…</option>
            {JOBS.map(j => <option key={j.slug} value={j.slug}>{j.title}</option>)}
            <option value="other">Other or general expression of interest</option>
          </select>
        </Field>
        <Field label="Work rights" id="app-rights" required>
          <select id="app-rights" name="app-rights" className="input-field" required defaultValue="">
            <option value="">Select…</option>
            <option>Australian citizen</option>
            <option>Permanent resident</option>
            <option>Temporary visa with work rights</option>
          </select>
        </Field>
        <Field label="Available start date" id="app-start" type="date" />
        <Field label="LinkedIn profile" id="app-linkedin" type="text" inputMode="url" autoComplete="url" hint="Optional. For example, linkedin.com/in/your-name" />
      </div>

      <Field label="Resume or CV" id="app-cv" type="file" accept=".pdf,.doc,.docx" hint={`PDF or Word document, up to ${MAX_UPLOAD_MB} MB.`} />

      <CheckGroup legend="Certifications you hold" name="app-certs" options={CERTS} />

      <Field
        label="Tell us about yourself"
        id="app-cover"
        required
        hint="Why you want to work in disability support, and what makes you a great fit for Modus Care."
      >
        <textarea id="app-cover" name="app-cover" className="input-field" rows={6} required aria-describedby="app-cover-hint" />
      </Field>
    </FormShell>
  )
}
