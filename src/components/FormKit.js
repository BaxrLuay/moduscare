'use client'
import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { submitForm } from '@/lib/submitForm'
import { TRAP_FIELD } from '@/lib/formLimits'
import { MC, TEL_HREF } from '@/data/contact'

/*
  Shared form building blocks. Every form:
  - says up front what the asterisk means,
  - confirms success in place (no auto-dismissing toast: nothing on this
    site times out), and moves focus to the confirmation,
  - offers the phone number if sending fails.
*/

export function Field({ label, id, hint, required, children, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined
  return (
    <div className="field">
      <label className="input-label" htmlFor={id}>
        {label}{required && <span aria-hidden="true" className="req"> *</span>}
      </label>
      {hint && <p id={hintId} className="input-hint">{hint}</p>}
      {children || (
        <input
          id={id}
          name={id}
          className="input-field"
          required={required}
          aria-describedby={hintId}
          {...inputProps}
        />
      )}
    </div>
  )
}

export function CheckGroup({ legend, name, options }) {
  return (
    <fieldset className="field check-group">
      <legend className="input-label">{legend}</legend>
      <div className="check-grid">
        {options.map(opt => (
          <label key={opt} className="check-option">
            <input type="checkbox" name={name} value={opt} />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// For forms in steps: `beforeSubmit` returns false to stop the send (and move on
// a step instead), `actions(sending)` replaces the submit button, and `onSent`
// runs after a successful send.
export function FormShell({ name, submitLabel, busyLabel = 'Sending…', successTitle, successBody, beforeSubmit, onSent, actions, children }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [problem, setProblem] = useState('')
  const doneRef = useRef(null)
  const errorRef = useRef(null)

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
    if (status === 'error') errorRef.current?.focus()
  }, [status])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (beforeSubmit && !beforeSubmit()) return
    const form = e.currentTarget
    setStatus('sending')
    try {
      await submitForm(name, new FormData(form))
      form.reset()
      setStatus('sent')
      onSent?.()
    } catch (err) {
      setProblem(err.userMessage || '')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status" ref={doneRef} tabIndex={-1}>
        <span className="form-done-icon"><Icon name="check" size={22} strokeWidth={2.25} /></span>
        <div>
          <p className="form-done-title">{successTitle}</p>
          <p className="text-soft" style={{ margin: '0 0 1.25rem' }}>{successBody}</p>
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => setStatus('idle')}>
            Send another
          </button>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'
  return (
    <form onSubmit={onSubmit} aria-busy={sending}>
      <p className="form-note">
        Fields marked <span aria-hidden="true" className="req">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>
      {children}
      <div className="form-trap" aria-hidden="true">
        <label>Leave this blank<input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" /></label>
      </div>
      {status === 'error' && (
        <p className="form-error" role="alert" ref={errorRef} tabIndex={-1}>
          <Icon name="alert" size={18} />
          <span>
            {problem || 'Sorry, that did not send. Please try again.'} Need a hand? Call us on{' '}
            <a href={TEL_HREF}>{MC.phone}</a>.
          </span>
        </p>
      )}
      {actions ? actions(sending) : (
        <button type="submit" className="btn" disabled={sending}>
          {sending ? busyLabel : submitLabel}
        </button>
      )}
    </form>
  )
}
