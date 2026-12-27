'use client'
import { Field, FormShell } from './FormKit'

function Select({ id, required, options, describedBy }) {
  return (
    <select id={id} name={id} className="input-field" required={required} aria-describedby={describedBy} defaultValue="">
      <option value="">Select…</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  )
}

function TextArea({ id, rows = 5, required, hint }) {
  return (
    <textarea
      id={id}
      name={id}
      className="input-field"
      rows={rows}
      required={required}
      aria-describedby={hint ? `${id}-hint` : undefined}
    />
  )
}

export function GeneralEnquiryForm() {
  return (
    <FormShell
      name="general-enquiry"
      submitLabel="Send message"
      successTitle="Thanks, your message is with us."
      successBody="We'll be in touch within 1 business day."
    >
      <div className="grid-2">
        <Field label="First name" id="gen-fname" autoComplete="given-name" required />
        <Field label="Last name"  id="gen-lname" autoComplete="family-name" required />
      </div>
      <div className="grid-2">
        <Field label="Email" id="gen-email" type="email" autoComplete="email" required />
        <Field label="Phone" id="gen-phone" type="tel" autoComplete="tel" />
      </div>
      <Field label="Subject" id="gen-subject" required />
      <Field label="Message" id="gen-msg" required>
        <TextArea id="gen-msg" required />
      </Field>
    </FormShell>
  )
}

export function CallbackForm() {
  return (
    <FormShell
      name="callback"
      submitLabel="Book callback"
      busyLabel="Booking…"
      successTitle="Callback booked."
      successBody="We'll call you in the time window you chose, on the next business day at the latest."
    >
      <div className="grid-2">
        <Field label="Name" id="cb-name" autoComplete="name" required />
        <Field label="Phone" id="cb-phone" type="tel" autoComplete="tel" required />
      </div>
      <Field label="Email" id="cb-email" type="email" autoComplete="email" />
      <Field label="Preferred time" id="cb-time" required>
        <Select id="cb-time" required options={['Morning (9am to 12pm)', 'Afternoon (12pm to 3pm)', 'Late afternoon (3pm to 5pm)']} />
      </Field>
      <Field label="What's it about?" id="cb-topic">
        <Select id="cb-topic" options={['General enquiry', 'NDIS information', 'Service enquiry', 'Referral', 'Other']} />
      </Field>
    </FormShell>
  )
}

export function FeedbackForm() {
  return (
    <FormShell
      name="feedback"
      submitLabel="Submit feedback"
      successTitle="Thank you for your feedback."
      successBody="It goes straight to our service quality team."
    >
      <Field label="Name" id="fb-name" autoComplete="name" />
      <Field label="Email" id="fb-email" type="email" autoComplete="email" hint="Only if you'd like a reply." />
      <Field label="Service used" id="fb-service">
        <Select id="fb-service" options={['Daily living', 'Personal care', 'Community access', 'Support coordination', 'Other']} />
      </Field>
      <Field label="Rating" id="fb-rating" required>
        <Select id="fb-rating" required options={['Excellent', 'Good', 'Average', 'Poor', 'Very poor']} />
      </Field>
      <Field label="Your feedback" id="fb-msg" required>
        <TextArea id="fb-msg" rows={4} required />
      </Field>
    </FormShell>
  )
}

export function ComplaintForm() {
  return (
    <FormShell
      name="complaint"
      submitLabel="Lodge complaint"
      busyLabel="Submitting…"
      successTitle="Your complaint has been lodged."
      successBody="It is handled confidentially, and we will respond within 5 business days."
    >
      <Field label="Name" id="cmp-name" autoComplete="name" required />
      <Field label="Email" id="cmp-email" type="email" autoComplete="email" required />
      <Field label="Phone" id="cmp-phone" type="tel" autoComplete="tel" />
      <Field label="Date of incident" id="cmp-date" type="date" />
      <Field label="What happened?" id="cmp-desc" required hint="Please include as much detail as you can: who, what, when and where.">
        <TextArea id="cmp-desc" required hint />
      </Field>
      <Field label="What would make it right?" id="cmp-res">
        <TextArea id="cmp-res" rows={3} />
      </Field>
    </FormShell>
  )
}
