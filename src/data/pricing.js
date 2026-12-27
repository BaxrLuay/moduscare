// NDIS price limits used by the rates table and the budget calculator.
// Source: NDIS Pricing Schedule 2026-27, in force from the date below.
// National (non-remote) limits. Until 31 December 2026 they are the same for
// registered and unregistered providers. Modus Care is NOT registered, so from
// 1 January 2027 it has lower limits for personal care (about 6% less) and
// community access (20% less). Update WORKER from the final schedule then, and
// split it in two, because the two supports will no longer share rates.
// Check for a new schedule every 1 July. It can also change mid-year.

export const PRICE_GUIDE_YEAR = '2026–27'
export const PRICE_GUIDE_FROM = '1 December 2026'

// Standard support worker rates. Personal care and community access share them.
const WORKER = { weekday: 73.58, saturday: 103.54, sunday: 133.50, ph: 163.46 }
const WORKER_EVENING = 81.07
const HOUSEHOLD = 64.59
const COORD_1 = 80.06
const COORD_2 = 100.14
const SLEEPOVER = 311.79
const EARLY_CHILDHOOD = 193.99
// Agreed with the participant. The schedule sets no limit per km.
const TRANSPORT_KM = 0.99

// Calculator support types.
// `rates` with one value means the price does not change by day.
// `unit` drives the input labels: hours per day, or a night on/off.
export const CALC_SUPPORTS = [
  { id: 'personal',  label: 'Personal care',                      unit: 'hour',  rates: WORKER },
  { id: 'community', label: 'Community access',                   unit: 'hour',  rates: WORKER },
  { id: 'domestic',  label: 'House cleaning and household tasks', unit: 'hour',  rates: { flat: HOUSEHOLD } },
  { id: 'coord1',    label: 'Support connection (level 1)',       unit: 'hour',  rates: { flat: COORD_1 } },
  { id: 'coord2',    label: 'Support coordination (level 2)',     unit: 'hour',  rates: { flat: COORD_2 } },
  { id: 'sleepover', label: 'Sleepover support',                  unit: 'night', rates: { flat: SLEEPOVER } },
]

const per = (amount, unit) => `$${amount.toFixed(2)}/${unit}`

export const PRICING_ROWS = [
  { support: 'Personal care, weekday',         cat: 'Core', rate: per(WORKER.weekday, 'hr'),  note: 'Daytime, 6am to 8pm' },
  { support: 'Personal care, weekday evening', cat: 'Core', rate: per(WORKER_EVENING, 'hr'),  note: 'Starts at 8pm or later, ends by midnight' },
  { support: 'Personal care, Saturday',        cat: 'Core', rate: per(WORKER.saturday, 'hr'), note: 'All day Saturday' },
  { support: 'Personal care, Sunday',          cat: 'Core', rate: per(WORKER.sunday, 'hr'),   note: 'All day Sunday' },
  { support: 'Personal care, public holiday',  cat: 'Core', rate: per(WORKER.ph, 'hr'),       note: 'Public holidays' },
  { support: 'House cleaning and household tasks', cat: 'Core',              rate: per(HOUSEHOLD, 'hr'),       note: 'One hourly rate' },
  { support: 'Sleepover support',                  cat: 'Core',              rate: per(SLEEPOVER, 'night'),    note: 'Includes up to 2 hours of active help' },
  { support: 'Transport assistance',               cat: 'Core',              rate: per(TRANSPORT_KM, 'km'),    note: 'Travel in a worker vehicle, agreed with you first' },
  { support: 'Support connection (level 1)',       cat: 'Capacity building', rate: per(COORD_1, 'hr'),         note: 'Help to understand and start using your plan' },
  { support: 'Support coordination (level 2)',     cat: 'Capacity building', rate: per(COORD_2, 'hr'),         note: 'Help to organise and manage your supports' },
  { support: 'Early childhood supports',           cat: 'Capacity building', rate: per(EARLY_CHILDHOOD, 'hr'), note: 'For children younger than 9' },
]
