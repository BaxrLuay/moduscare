'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Icon from '@/components/Icon'
import { Field, FormShell } from '@/components/FormKit'
import { SERVICES, SERVICE_AREAS } from '@/data/services'
import { MC, TEL_HREF } from '@/data/contact'
import { MAX_UPLOAD_MB } from '@/lib/formLimits'

const SELF = 'Myself'
const WORK = 'Someone I work with'
const REFERRERS = [SELF, 'A family member or friend', WORK]
const ROLES = [
  'Support coordinator', 'Local Area Coordinator (LAC)',
  'Early childhood partner', 'NDIS planner', 'Health professional', 'Other provider or organisation', 'Other',
]
const AGENCY = 'NDIA-managed (agency)'
const PLAN_TYPES = ['Plan-managed', 'Self-managed', AGENCY, 'Not sure']
const STEPS = ['Who', 'About', 'Supports', 'Contact']

// A pill you can pick: radio for one answer, checkbox for several.
function Chips({ legend, hint, name, options, type = 'radio', required, value, onChange, className = '' }) {
  return (
    <fieldset className={`ref-chips ${className}`}>
      <legend className="input-label">
        {legend}{required && <span aria-hidden="true" className="req"> *</span>}
      </legend>
      {hint && <p className="input-hint">{hint}</p>}
      <div className="planner-chips">
        {options.map(opt => (
          <label key={opt} className="planner-chip">
            <input
              type={type} name={name} value={opt} required={required}
              {...(onChange ? { checked: value === opt, onChange: () => onChange(opt) } : {})}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Area({ id, rows = 4, required, hint }) {
  return (
    <textarea id={id} name={id} rows={rows} required={required} className="input-field" aria-describedby={hint ? `${id}-hint` : undefined} />
  )
}

function Pick({ id, options, required }) {
  return (
    <select id={id} name={id} required={required} className="input-field" defaultValue="">
      <option value="">Select…</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  )
}

/*
  One form in four short steps. Every step stays mounted, so going back loses
  nothing. Steps after the current one are disabled, which keeps their required
  fields out of the browser's validation until the visitor reaches them.
*/
export default function ReferralForm() {
  const [step, setStep] = useState(0)
  const [who, setWho] = useState('')
  const [plan, setPlan] = useState('')
  const [first, setFirst] = useState('')
  const [tried, setTried] = useState(false) // this step failed the browser's check
  const topRef = useRef(null)
  const headingRefs = useRef([])
  const moved = useRef(false)

  const self = who === SELF
  const last = STEPS.length - 1

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    topRef.current?.scrollIntoView({ block: 'start' })
    headingRefs.current[step]?.focus({ preventScroll: true })
  }, [step])

  const go = (to) => { moved.current = true; setTried(false); setStep(to) }

  // The browser has already checked the current step by the time this runs.
  const beforeSubmit = () => {
    if (step === last) return true
    go(step + 1)
    return false
  }

  const reset = () => { setStep(0); setWho(''); setPlan(''); setFirst(''); setTried(false) }

  const panel = (i, title, children) => (
    <fieldset className="ref-panel" hidden={step !== i} disabled={i > step} data-tried={tried || undefined}
      onInvalidCapture={() => setTried(true)} aria-labelledby={`ref-step-${i}`}
    >
      <h2 id={`ref-step-${i}`} tabIndex={-1} ref={el => { headingRefs.current[i] = el }}>
        <span className="sr-only">Step {i + 1} of {STEPS.length}: </span>{title}
      </h2>
      {children}
    </fieldset>
  )

  return (
    <div className="ref-board" ref={topRef}>
      <FormShell
        name="referral"
        busyLabel="Sending referral…"
        successTitle="Referral received. Thank you."
        successBody="Our team will review it and contact you within 2 business days."
        beforeSubmit={beforeSubmit}
        onSent={reset}
        actions={(sending) => (
          <div className="ref-actions">
            {step > 0 && (
              <button type="button" className="btn btn--quiet" onClick={() => go(step - 1)} disabled={sending}>Back</button>
            )}
            <button type="submit" className="btn" disabled={sending}>
              {step < last ? <>Next <Icon name="arrow" size={18} /></> : sending ? 'Sending referral…' : 'Send referral'}
            </button>
          </div>
        )}
      >
        <ol className="ref-steps plain-list" aria-label="Progress">
          {STEPS.map((label, i) => (
            <li key={label} data-state={i < step ? 'done' : i === step ? 'now' : 'next'} aria-current={i === step ? 'step' : undefined}>
              {i < step ? (
                <button type="button" onClick={() => go(i)}>
                  <span className="ref-dot"><Icon name="check" size={18} strokeWidth={2.75} /></span>
                  <span><span className="sr-only">Go back to </span>{label}</span>
                </button>
              ) : (
                <span><span className="ref-dot" aria-hidden="true">{i + 1}</span><span>{label}</span></span>
              )}
            </li>
          ))}
        </ol>

        {panel(0, 'Who is this referral for?', <>
          <Chips legend="I'm referring" name="ref-for" options={REFERRERS} required value={who} onChange={setWho} />
          {who && !self && (
            <div className="ref-reveal">
              <p className="form-heading">Your details</p>
              <div className="grid-2">
                <Field label="Your name" id="ref-name" autoComplete="name" required />
                {who === WORK
                  ? <Field label="Your role" id="ref-role" required><Pick id="ref-role" options={ROLES} required /></Field>
                  : <Field label="How do you know them?" id="ref-relation" />}
                <Field label="Your email" id="ref-email" type="email" autoComplete="email" required />
                <Field label="Your phone" id="ref-phone" type="tel" autoComplete="tel" required />
              </div>
              {who === WORK && <Field label="Organisation" id="ref-org" autoComplete="organization" />}
            </div>
          )}
          {self && <p className="ref-note">Good to meet you. The next questions are about you.</p>}
        </>)}

        {panel(1, self ? 'About you' : 'About the person', <>
          <div className="grid-2">
            <Field label="Full name" id="ref-pname" autoComplete={self ? 'name' : 'off'} required />
            <Field label="Date of birth" id="ref-dob" type="date" autoComplete={self ? 'bday' : 'off'} required />
            <Field label="Gender" id="ref-gender"><Pick id="ref-gender" options={['Male', 'Female', 'Other', 'Prefer not to say']} /></Field>
            <Field label="Suburb or address" id="ref-address" autoComplete={self ? 'street-address' : 'off'} required />
          </div>
          <Field
            label="NDIS number" id="ref-ndis" inputMode="numeric" autoComplete="off"
            pattern="\s*(\d\s*){9}" title="9 digits"
            hint="9 digits, on the NDIS plan. Leave blank if you don't have it."
          />
          <Chips legend="How is the plan managed?" name="ref-plan" options={PLAN_TYPES} value={plan} onChange={setPlan} />
          <div role="status">
            {plan === AGENCY && (
              <p className="ref-note">
                We can only support people who are plan-managed or self-managed. Call us on{' '}
                <a href={TEL_HREF} className="text-link">{MC.phone}</a> and we'll talk through the options.
              </p>
            )}
          </div>
          <Field label="Disability and health needs" id="ref-health" hint="Share only what helps us prepare: diagnosis, mobility, allergies, medication.">
            <Area id="ref-health" hint />
          </Field>
        </>)}

        {panel(2, self ? 'What would you like help with?' : 'What do they need help with?', <>
          <p className="text-soft ref-lead">Pick as many as you like. Not sure? Skip this and tell us in your own words.</p>
          {SERVICE_AREAS.map(area => (
            <Chips
              key={area.id} type="checkbox" legend={area.label} name="ref-services" className={`tone-${area.tone}`}
              options={SERVICES.filter(s => s.category === area.id).map(s => s.title)}
            />
          ))}
          <Field label="Reason for the referral" id="ref-reason" required hint={self ? "What's happening now, and what you'd like to change." : "What's happening now, and what they'd like to change."}>
            <Area id="ref-reason" rows={5} required hint />
          </Field>
        </>)}

        {panel(3, 'How do we get in touch?', <>
          {!self && (
            <Chips legend="Who should we contact first?" name="ref-first" options={['Me', "The person I'm referring"]} required value={first} onChange={setFirst} />
          )}
          <div className="grid-2">
            <Field label={self ? 'Your phone' : 'Their phone'} id="ref-pphone" type="tel" autoComplete={self ? 'tel' : 'off'} required={self || (!!first && first !== 'Me')} />
            <Field label={self ? 'Your email' : 'Their email'} id="ref-pemail" type="email" autoComplete={self ? 'email' : 'off'} />
          </div>
          <Chips legend="Best way to make contact" name="ref-method" options={['Phone call', 'Text message', 'Email']} />
          <div className="grid-2">
            <Field label="Good times to call" id="ref-times" />
            <Field label="Main language" id="ref-language" />
          </div>
          <Chips legend="Is an interpreter needed?" name="ref-interpreter" options={['No', 'Yes']} />
          <Field label="Supporting documents" id="ref-files" type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" hint={`Optional. Plan goals, reports or letters, as PDF, Word, JPG or PNG. Up to ${MAX_UPLOAD_MB} MB in total.`} />
          <Field label="Anything else?" id="ref-notes"><Area id="ref-notes" rows={3} /></Field>
          <label className="check-option ref-consent">
            <input type="checkbox" name="ref-consent" value="yes" required />
            <span>
              {self
                ? 'I agree to Modus Care using these details to respond to my referral.'
                : 'This person, or their nominee or guardian, knows about this referral and agrees to me sharing their details with Modus Care.'}
              <span aria-hidden="true" className="req"> *</span>
            </span>
          </label>
          <p className="input-hint">Read how we look after personal information in our <Link href="/privacy" className="text-link">Privacy Policy</Link>.</p>
        </>)}
      </FormShell>
    </div>
  )
}
