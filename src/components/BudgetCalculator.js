'use client'
import { useState } from 'react'

const RATES = {
  personal:     { weekday: 67.56, saturday: 95.07, sunday: 122.59, ph: 150.10 },
  community:    { weekday: 67.56, saturday: 95.07, sunday: 122.59, ph: 150.10 },
  domestic:     { weekday: 55.20, saturday: 77.28, sunday:  99.72, ph: 122.16 },
  coord1:       { weekday: 100.14, saturday: 100.14, sunday: 100.14, ph: 100.14 },
  coord2:       { weekday: 100.14, saturday: 100.14, sunday: 100.14, ph: 100.14 },
  'plan-mgmt':  { weekday: 104.45, saturday: 104.45, sunday: 104.45, ph: 104.45 },
  sleepover:    { weekday: 286.56, saturday: 286.56, sunday: 286.56, ph: 286.56 },
}

const SERVICES = [
  { id: 'personal',   label: 'Personal Care' },
  { id: 'community',  label: 'Community Access' },
  { id: 'domestic',   label: 'Domestic Assistance' },
  { id: 'coord1',     label: 'Support Coordination Lvl 1' },
  { id: 'coord2',     label: 'Support Coordination Lvl 2' },
  { id: 'plan-mgmt',  label: 'Plan Management' },
  { id: 'sleepover',  label: 'Sleepover Support (per night)' },
]

export default function BudgetCalculator() {
  const [service,  setService]  = useState('personal')
  const [weekday,  setWeekday]  = useState(5)
  const [saturday, setSaturday] = useState(1)
  const [sunday,   setSunday]   = useState(0)
  const [ph,       setPh]       = useState(0)

  const r = RATES[service] || RATES.personal
  const weekly = (weekday * r.weekday) + (saturday * r.saturday) + (sunday * r.sunday) + (ph * r.ph)
  const annual = weekly * 52

  const fmt = (n) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(n)

  return (
    <div>
      <div style={{ marginBottom: '1.25rem' }}>
        <label className="input-label" htmlFor="calc-service">Support type</label>
        <select id="calc-service" className="input-field" value={service} onChange={e => setService(e.target.value)}>
          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <p className="text-soft" style={{ fontSize: '.82rem', margin: '.5rem 0 0' }}>
          Weekday ${r.weekday} · Saturday ${r.saturday} · Sunday ${r.sunday} · Public holiday ${r.ph}
        </p>
      </div>

      <p className="form-heading" style={{ fontSize: '.95rem' }}>
        Sessions / hours per week:
      </p>
      <div className="grid-4" style={{ gap: '1rem', marginBottom: '1.5rem', gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {[
          { id: 'calc-wd',  label: 'Weekday',        value: weekday,  set: setWeekday },
          { id: 'calc-sat', label: 'Saturday',       value: saturday, set: setSaturday },
          { id: 'calc-sun', label: 'Sunday',         value: sunday,   set: setSunday },
          { id: 'calc-ph',  label: 'Public holiday', value: ph,       set: setPh },
        ].map(({ id, label, value, set }) => (
          <div key={id}>
            <label className="input-label" htmlFor={id}>{label}</label>
            <input
              id={id}
              type="number" min="0" max="24" step="0.5"
              className="input-field"
              value={value}
              onChange={e => set(Math.max(0, Number(e.target.value) || 0))}
            />
          </div>
        ))}
      </div>

      <div
        aria-live="polite"
        style={{
          background: 'var(--color-ink)',
          color: 'var(--color-paper)',
          borderRadius: 18,
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', marginBottom: '.75rem' }}>
          <div>
            <div className="text-soft" style={{ fontSize: '.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem', color: 'var(--color-on-dark-soft)' }}>
              Weekly cost
            </div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-gold)' }}>
              {fmt(weekly)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem', color: 'var(--color-on-dark-soft)' }}>
              Annual cost
            </div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {fmt(annual)}
            </div>
          </div>
        </div>
        <p style={{ fontSize: '.78rem', color: 'var(--color-on-dark-soft)', margin: 0 }}>
          Based on the NDIS 2024–25 price guide. Estimates only: actual funding depends on your NDIS plan.
        </p>
      </div>
    </div>
  )
}
