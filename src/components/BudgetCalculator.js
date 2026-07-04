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

  const fieldSt = { marginBottom: 0 }

  return (
    <div>
      <div className="grid-2" style={{ gap: '1.25rem', marginBottom: '1.25rem' }}>
        <div style={fieldSt}>
          <label className="input-label">Support Type</label>
          <select className="input-field" value={service} onChange={e => setService(e.target.value)}>
            {SERVICES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>
        <div style={fieldSt}>
          <label className="input-label">Rate info</label>
          <div className="input-field" style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.85rem', color: '#6b7280' }}>
            WD ${r.weekday} · Sat ${r.saturday} · Sun ${r.sunday} · PH ${r.ph}
          </div>
        </div>
      </div>

      <p style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 700, marginBottom: '.75rem', fontSize: '.95rem' }}>
        Sessions / hours per week:
      </p>
      <div className="grid-4" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Weekday',      value: weekday,  set: setWeekday },
          { label: 'Saturday',     value: saturday, set: setSaturday },
          { label: 'Sunday',       value: sunday,   set: setSunday },
          { label: 'Public Hol.', value: ph,        set: setPh },
        ].map(({ label, value, set }) => (
          <div key={label}>
            <label className="input-label">{label}</label>
            <input
              type="number" min="0" max="24" step="0.5"
              className="input-field"
              value={value}
              onChange={e => set(Number(e.target.value))}
            />
          </div>
        ))}
      </div>

      <div style={{ background: '#1a1a2e', color: '#fff', borderRadius: '16px', padding: '1.5rem', border: '2px solid #1a1a2e', boxShadow: '4px 4px 0 #7B2FBE' }}>
        <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,.08)', borderRadius: '12px', padding: '1.25rem' }}>
            <div style={{ fontSize: '.75rem', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem' }}>Weekly Cost</div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 800, color: '#FFC947' }}>{fmt(weekly)}</div>
          </div>
          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,.08)', borderRadius: '12px', padding: '1.25rem' }}>
            <div style={{ fontSize: '.75rem', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem' }}>Annual Cost</div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontWeight: 800, color: '#FF6B9D' }}>{fmt(annual)}</div>
          </div>
        </div>
        <p style={{ fontSize: '.75rem', color: '#6b7280', textAlign: 'center' }}>
          Based on NDIS 2024–25 price guide. Estimates only — actual funding depends on your NDIS plan.
        </p>
      </div>
    </div>
  )
}
