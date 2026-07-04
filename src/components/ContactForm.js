'use client'
import { useState, useContext } from 'react'
import { ToastContext } from './Providers'

function Field({ label, id, type = 'text', required, children, ...props }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label className="input-label" htmlFor={id}>{label}{required && ' *'}</label>
      {children || <input id={id} type={type} className="input-field" required={required} {...props} />}
    </div>
  )
}

function useForm(successMsg) {
  const [loading, setLoading] = useState(false)
  const toast = useContext(ToastContext)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    e.target.reset()
    toast?.showToast(successMsg, 'success')
  }
  return { loading, handleSubmit }
}

export function GeneralEnquiryForm() {
  const { loading, handleSubmit } = useForm('Thanks! We\'ll be in touch within 1 business day.')
  return (
    <form onSubmit={handleSubmit}>
      <div className="grid-2">
        <Field label="First Name" id="gen-fname" required />
        <Field label="Last Name"  id="gen-lname" required />
      </div>
      <Field label="Email" id="gen-email" type="email" required />
      <Field label="Phone" id="gen-phone" type="tel" />
      <Field label="Subject" id="gen-subject" required />
      <Field label="Message" id="gen-msg" required>
        <textarea id="gen-msg" className="input-field" rows={5} required style={{ resize: 'vertical' }} />
      </Field>
      <button type="submit" className="btn-candy" disabled={loading}>
        {loading ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}

export function ReferralForm() {
  const { loading, handleSubmit } = useForm('Referral received! Our team will review within 2 business days.')
  const services = ['Daily Living', 'Personal Care', 'SIL', 'Community Access', 'Support Coordination', 'Plan Management', 'Allied Health', 'Transport']
  return (
    <form onSubmit={handleSubmit}>
      <p style={{ fontWeight: 700, marginBottom: '.75rem', fontFamily: 'var(--font-outfit,Outfit,sans-serif)' }}>Referrer Details</p>
      <div className="grid-2">
        <Field label="Your Name" id="ref-name" required />
        <Field label="Organisation" id="ref-org" />
      </div>
      <div className="grid-2">
        <Field label="Email" id="ref-email" type="email" required />
        <Field label="Phone" id="ref-phone" type="tel" required />
      </div>
      <p style={{ fontWeight: 700, margin: '1.25rem 0 .75rem', fontFamily: 'var(--font-outfit,Outfit,sans-serif)' }}>Participant Details</p>
      <div className="grid-2">
        <Field label="Participant Name" id="ref-pname" required />
        <Field label="Date of Birth"   id="ref-dob"   type="date" />
      </div>
      <Field label="NDIS Number" id="ref-ndis" />
      <Field label="Services Needed" id="ref-services" required>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '.5rem', marginTop: '.25rem' }}>
          {services.map(s => (
            <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.9rem' }}>
              <input type="checkbox" name="services" value={s} />
              {s}
            </label>
          ))}
        </div>
      </Field>
      <Field label="Additional Notes" id="ref-notes">
        <textarea id="ref-notes" className="input-field" rows={4} style={{ resize: 'vertical' }} />
      </Field>
      <button type="submit" className="btn-candy btn-candy--accent" disabled={loading}>
        {loading ? 'Submitting…' : 'Submit Referral'}
      </button>
    </form>
  )
}

export function SILRequestForm() {
  const { loading, handleSubmit } = useForm('SIL enquiry received! We\'ll contact you within 3 business days.')
  return (
    <form onSubmit={handleSubmit}>
      <div className="grid-2">
        <Field label="Full Name" id="sil-name" required />
        <Field label="Date of Birth" id="sil-dob" type="date" />
      </div>
      <div className="grid-2">
        <Field label="NDIS Number" id="sil-ndis" required />
        <Field label="Phone" id="sil-phone" type="tel" required />
      </div>
      <Field label="Email" id="sil-email" type="email" required />
      <Field label="Preferred Location / Suburb" id="sil-location" />
      <Field label="Current Living Situation" id="sil-current" required>
        <select id="sil-current" className="input-field" required>
          <option value="">Select…</option>
          {['Living with family', 'Shared accommodation', 'Hospital/facility', 'Other'].map(o => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Support Needs Description" id="sil-needs" required>
        <textarea id="sil-needs" className="input-field" rows={5} required style={{ resize: 'vertical' }} placeholder="Describe daily support needs, primary disability, and any other relevant information." />
      </Field>
      <button type="submit" className="btn-candy btn-candy--emerald" disabled={loading}>
        {loading ? 'Submitting…' : 'Submit SIL Request'}
      </button>
    </form>
  )
}

export function CallbackForm() {
  const { loading, handleSubmit } = useForm('Callback booked! We\'ll call you at your preferred time.')
  return (
    <form onSubmit={handleSubmit}>
      <div className="grid-2">
        <Field label="Name" id="cb-name" required />
        <Field label="Phone" id="cb-phone" type="tel" required />
      </div>
      <Field label="Email" id="cb-email" type="email" />
      <Field label="Preferred Time" id="cb-time" required>
        <select id="cb-time" className="input-field" required>
          <option value="">Select…</option>
          {['Morning (9am–12pm)', 'Afternoon (12pm–3pm)', 'Late afternoon (3pm–5pm)'].map(o => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="What's it about?" id="cb-topic">
        <select id="cb-topic" className="input-field">
          <option value="">Select…</option>
          {['General enquiry', 'NDIS information', 'Service enquiry', 'Referral', 'Other'].map(o => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <button type="submit" className="btn-candy btn-candy--amber" disabled={loading}>
        {loading ? 'Booking…' : 'Book Callback'}
      </button>
    </form>
  )
}

export function FeedbackForm() {
  const { loading, handleSubmit } = useForm('Thank you for your feedback!')
  return (
    <form onSubmit={handleSubmit}>
      <Field label="Name" id="fb-name" />
      <Field label="Email" id="fb-email" type="email" />
      <Field label="Service Used" id="fb-service">
        <select id="fb-service" className="input-field">
          <option value="">Select…</option>
          {['Daily Living', 'Personal Care', 'SIL', 'Community Access', 'Support Coordination', 'Other'].map(o => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Rating" id="fb-rating" required>
        <select id="fb-rating" className="input-field" required>
          <option value="">Select…</option>
          {['⭐⭐⭐⭐⭐ Excellent', '⭐⭐⭐⭐ Good', '⭐⭐⭐ Average', '⭐⭐ Poor', '⭐ Very Poor'].map(o => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Your Feedback" id="fb-msg" required>
        <textarea id="fb-msg" className="input-field" rows={4} required style={{ resize: 'vertical' }} />
      </Field>
      <button type="submit" className="btn-candy btn-candy--emerald" disabled={loading}>
        {loading ? 'Sending…' : 'Submit Feedback'}
      </button>
    </form>
  )
}

export function ComplaintForm() {
  const { loading, handleSubmit } = useForm('Complaint lodged. We take all complaints seriously and will respond within 5 business days.')
  return (
    <form onSubmit={handleSubmit}>
      <Field label="Name" id="cmp-name" required />
      <Field label="Email" id="cmp-email" type="email" required />
      <Field label="Phone" id="cmp-phone" type="tel" />
      <Field label="Date of Incident" id="cmp-date" type="date" />
      <Field label="Description of Complaint" id="cmp-desc" required>
        <textarea id="cmp-desc" className="input-field" rows={5} required style={{ resize: 'vertical' }} placeholder="Please provide as much detail as possible." />
      </Field>
      <Field label="Preferred Resolution" id="cmp-res">
        <textarea id="cmp-res" className="input-field" rows={3} style={{ resize: 'vertical' }} />
      </Field>
      <button type="submit" className="btn-candy btn-candy--dark" disabled={loading}>
        {loading ? 'Submitting…' : 'Lodge Complaint'}
      </button>
    </form>
  )
}
