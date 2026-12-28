'use client'
import { useState } from 'react'
import Icon from '@/components/Icon'
import { CALC_SUPPORTS, PRICE_GUIDE_YEAR } from '@/data/pricing'

const DAYS = [
  { short: 'Mon', name: 'Monday',    rate: 'weekday' },
  { short: 'Tue', name: 'Tuesday',   rate: 'weekday' },
  { short: 'Wed', name: 'Wednesday', rate: 'weekday' },
  { short: 'Thu', name: 'Thursday',  rate: 'weekday' },
  { short: 'Fri', name: 'Friday',    rate: 'weekday' },
  { short: 'Sat', name: 'Saturday',  rate: 'saturday' },
  { short: 'Sun', name: 'Sunday',    rate: 'sunday' },
]

const RATE_LABELS = [
  { key: 'weekday',  label: 'Weekdays' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday',   label: 'Sunday' },
  { key: 'ph',       label: 'Public holidays' },
]

const MAX_DAY = 24
const MAX_HOLIDAY = 300
const WEEKS = 52
const EMPTY_WEEK = DAYS.map(() => 0)

const money = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' })
const fmt = (n) => money.format(n)
const count = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'}`

// Quarter hours are the smallest step, and a typo can't go past the cap.
const clean = (raw, max) => {
  const n = Number(raw)
  return Number.isFinite(n) ? Math.min(Math.max(0, Math.round(n * 4) / 4), max) : 0
}

// − / + buttons around a box you can also type in. The draft keeps
// half-typed values (an empty box, "2.") on screen until you leave the field.
function Stepper({ value, max, label, onChange }) {
  const [draft, setDraft] = useState(null)
  const step = (by) => { setDraft(null); onChange(clean(value + by, max)) }
  return (
    <div className="stepper">
      <button type="button" className="stepper-btn" aria-label={`One hour less, ${label}`} aria-disabled={value <= 0} onClick={() => step(-1)}>
        <Icon name="minus" size={18} strokeWidth={2.5} />
      </button>
      <input
        type="number" min="0" max={max} step="0.25" inputMode="decimal"
        className="stepper-input"
        aria-label={`Hours, ${label}`}
        value={draft ?? value}
        onChange={e => { setDraft(e.target.value); onChange(clean(e.target.value, max)) }}
        onBlur={() => setDraft(null)}
      />
      <button type="button" className="stepper-btn" aria-label={`One hour more, ${label}`} aria-disabled={value >= max} onClick={() => step(1)}>
        <Icon name="plus" size={18} strokeWidth={2.5} />
      </button>
    </div>
  )
}

export default function BudgetCalculator() {
  const [supportId, setSupportId] = useState(CALC_SUPPORTS[0].id)
  // Every week starts empty. Each kind of support keeps its own, so switching
  // back loses nothing.
  const [week, setWeek] = useState({ byDay: EMPTY_WEEK, flat: EMPTY_WEEK, night: EMPTY_WEEK })
  const [holidayHours, setHolidayHours] = useState(0)

  const support = CALC_SUPPORTS.find(s => s.id === supportId) ?? CALC_SUPPORTS[0]
  const { rates, unit } = support
  const nights = unit === 'night'
  const byDay = !('flat' in rates)
  const kind = nights ? 'night' : byDay ? 'byDay' : 'flat'
  const days = week[kind]

  const setDay = (i, value) =>
    setWeek(prev => ({ ...prev, [kind]: prev[kind].map((v, j) => (j === i ? value : v)) }))

  const lines = byDay
    ? RATE_LABELS.filter(r => r.key !== 'ph').map(r => ({
        label: r.label,
        qty: days.reduce((sum, v, i) => sum + (DAYS[i].rate === r.key ? v : 0), 0),
        rate: rates[r.key],
      }))
    : [{ label: support.label, qty: days.reduce((a, b) => a + b, 0), rate: rates.flat }]
  const shownLines = lines.filter(l => l.qty > 0)

  const weekly = lines.reduce((sum, l) => sum + l.qty * l.rate, 0)
  const holidays = byDay ? holidayHours * rates.ph : 0
  const yearly = weekly * WEEKS + holidays
  const monthly = yearly / 12
  const tallest = Math.max(8, ...days)

  return (
    <div className="planner">
      <div className="planner-board">
        <fieldset className="planner-step">
          <legend>1. Pick a support</legend>
          <div className="planner-chips">
            {CALC_SUPPORTS.map(s => (
              <label key={s.id} className="planner-chip">
                <input type="radio" name="calc-support" value={s.id} checked={s.id === supportId} onChange={() => setSupportId(s.id)} />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="planner-step">
          <legend>2. {nights ? 'Tap the nights you need' : 'Fill in a usual week'} <small>(per {unit})</small></legend>
          <ul className="planner-key plain-list">
            {byDay
              ? RATE_LABELS.map(r => (
                  <li key={r.key} data-rate={r.key}>{r.label} <strong>{fmt(rates[r.key])}</strong></li>
                ))
              : <li data-rate="weekday">Any day <strong>{fmt(rates.flat)}</strong></li>}
          </ul>

          <div className={`planner-week${nights ? ' planner-week--nights' : ''}`}>
            {DAYS.map((d, i) => {
              const rate = byDay ? d.rate : 'weekday'
              const fill = nights ? days[i] : days[i] / tallest
              return nights ? (
                <button
                  key={d.name} type="button" className="planner-day" data-rate={rate}
                  aria-pressed={days[i] === 1} onClick={() => setDay(i, days[i] ? 0 : 1)}
                >
                  <span className="planner-day-name"><span aria-hidden="true">{d.short}</span><span className="sr-only">{d.name} night</span></span>
                  <span className="planner-bar" aria-hidden="true"><span style={{ '--fill': fill }} /></span>
                  <span className="planner-tick" aria-hidden="true"><Icon name={days[i] ? 'check' : 'plus'} size={20} strokeWidth={2.5} /></span>
                </button>
              ) : (
                <div key={d.name} className="planner-day" data-rate={rate}>
                  <span className="planner-day-name" aria-hidden="true">{d.short}</span>
                  <span className="planner-bar" aria-hidden="true"><span style={{ '--fill': fill }} /></span>
                  <Stepper value={days[i]} max={MAX_DAY} label={d.name} onChange={v => setDay(i, v)} />
                </div>
              )
            })}
          </div>
        </fieldset>

        {byDay && (
          <fieldset className="planner-step planner-holidays">
            <legend>3. Public holidays, if you need them</legend>
            <Stepper value={holidayHours} max={MAX_HOLIDAY} label="public holidays per year" onChange={setHolidayHours} />
            <p className="text-soft">Extra hours over a whole year, on top of your usual week.</p>
          </fieldset>
        )}
      </div>

      <div className="receipt">
        <h3>Your estimate</h3>
        <p className="receipt-sub">{support.label}</p>
        {shownLines.length > 0 && (
          <dl className="receipt-lines">
            {shownLines.map(l => (
              <div key={l.label}>
                <dt>{l.label}<small>{count(l.qty, unit)} × {fmt(l.rate)}</small></dt>
                <dd>{fmt(l.qty * l.rate)}</dd>
              </div>
            ))}
          </dl>
        )}
        {yearly === 0 && (
          <p className="receipt-empty">Add {nights ? 'a night' : 'some hours'} and the total shows up here.</p>
        )}
        <dl className="receipt-totals">
          <div className="receipt-main"><dt>A week</dt><dd>{fmt(weekly)}</dd></div>
          <div><dt>A month</dt><dd>{fmt(monthly)}</dd></div>
          {holidays > 0 && (
            <div className="receipt-extra"><dt>Public holidays, a year</dt><dd>{fmt(holidays)}</dd></div>
          )}
          <div><dt>A year</dt><dd>{fmt(yearly)}</dd></div>
        </dl>
        <p className="receipt-note">
          Based on the NDIS {PRICE_GUIDE_YEAR} price limits. An estimate only: your actual
          funding depends on your NDIS plan.
        </p>
        <p className="sr-only" role="status">
          {fmt(weekly)} a week, {fmt(monthly)} a month, {fmt(yearly)} a year.
        </p>
      </div>
    </div>
  )
}
