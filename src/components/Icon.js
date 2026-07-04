/*
  Modus Care icon set — hand-drawn geometric glyphs on a 24px grid.
  Style: single stroke, currentColor, rounded caps, no fills.
*/

const PATHS = {
  /* ── UI ── */
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: (<><path d="M4 12h16" /><path d="M14 6l6 6-6 6" /></>),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevron: <path d="M6 9.5l6 6 6-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7.5 9 6 9-6" /></>),
  pin: (<><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  target: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="0.5" /></>),
  eye: (<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>),
  handshake: (<><path d="M8 15a4 4 0 0 1 0-6l3-3" /><path d="M16 9a4 4 0 0 1 0 6l-3 3" /><path d="M9.5 12h5" /></>),
  heart: <path d="M12 20s-7.2-4.6-9-9.2A5 5 0 0 1 12 7.6 5 5 0 0 1 21 10.8C19.2 15.4 12 20 12 20z" />,
  star: <path d="M12 4l2.3 4.9 5.2.7-3.8 3.7.9 5.2-4.6-2.5-4.6 2.5.9-5.2L4.5 9.6l5.2-.7z" />,
  search: (<><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5 20 20" /></>),
  sprout: (<><path d="M12 20.5v-7.5" /><path d="M12 13c0-4 3-6.5 7.5-6.5 0 4.5-3 6.5-7.5 6.5z" /><path d="M12 13c0-3-2.3-5-6.5-5 0 3.2 2.3 5 6.5 5z" /></>),
  globe: (<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17" /><path d="M12 3.5c2.5 2.3 3.8 5.2 3.8 8.5s-1.3 6.2-3.8 8.5c-2.5-2.3-3.8-5.2-3.8-8.5S9.5 5.8 12 3.5z" /></>),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" /></>),
  alert: (<><path d="M12 4 21 19.5H3z" /><path d="M12 10.5v4" /><path d="M12 17.2v.01" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 9.5h17" /><path d="M8 3v4M16 3v4" /></>),
  wallet: (<><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M21 11h-4a2 2 0 0 0 0 4h4" /></>),
  users: (<><circle cx="9" cy="8.5" r="3.5" /><path d="M3 19.5c.7-3 3.2-4.7 6-4.7s5.3 1.7 6 4.7" /><path d="M16 5.6a3 3 0 0 1 0 5.8" /><path d="M17.5 14.9c1.8.6 3.1 2 3.5 4.1" /></>),
  instagram: (<><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.8" /><path d="M17.1 6.9v.01" /></>),
  facebook: (<><path d="M15.5 4.5h-2A3.5 3.5 0 0 0 10 8v13" /><path d="M7.5 12h6.5" /></>),
  linkedin: (<><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8.2 10.8v6" /><path d="M8.2 7.6v.01" /><path d="M11.8 16.8v-6" /><path d="M11.8 13.4a2.1 2.1 0 0 1 4.2 0v3.4" /></>),

  /* ── Services (keyed near SERVICES ids) ── */
  sil: (<><path d="M4 11.5 12 4.5l8 7" /><path d="M6 10v9.5h12V10" /><path d="M12 16.3s-2.3-1.5-2.9-3a1.65 1.65 0 0 1 2.9-1.5 1.65 1.65 0 0 1 2.9 1.5c-.6 1.5-2.9 3-2.9 3z" /></>),
  sda: (<><path d="M4 11.5 12 4.5l8 7" /><path d="M6 10v9.5h12V10" /><path d="M9.5 19.5v-5h5v5" /></>),
  coordination: (<><rect x="5.5" y="4.5" width="13" height="16" rx="2" /><path d="M9.5 4.5h5v2.5h-5z" /><path d="M9 12h6M9 15.5h4" /></>),
  community: (<><circle cx="12" cy="6.5" r="2" /><circle cx="6" cy="16.5" r="2" /><circle cx="18" cy="16.5" r="2" /><path d="M10.8 8.2 7 14.8M13.2 8.2l3.8 6.6M8 16.5h8" /></>),
  daily: (<><path d="M4 17h16" /><path d="M7.5 17a4.5 4.5 0 0 1 9 0" /><path d="M12 8V5.5M5.8 10.3 7.6 12M18.2 10.3 16.4 12" /></>),
  'personal-care': (<><path d="M12 4c2 2.5 3.4 4.6 3.4 6.6a3.4 3.4 0 1 1-6.8 0C8.6 8.6 10 6.5 12 4z" /><path d="M6 18h12" /><path d="M8.5 21h7" /></>),
  household: (<><path d="M4 11.5 12 4.5l8 7" /><path d="M6 10v9.5h12V10" /><path d="M12 11.8l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" /></>),
  employment: (<><rect x="3.5" y="8" width="17" height="11.5" rx="2" /><path d="M9 8V6.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V8" /><path d="M3.5 13h17" /></>),
  transport: (<><path d="M4 16v-3.5l2-5A2 2 0 0 1 7.9 6.2h8.2a2 2 0 0 1 1.9 1.3l2 5V16" /><path d="M4 12.5h16" /><circle cx="7.5" cy="16.5" r="1.8" /><circle cx="16.5" cy="16.5" r="1.8" /></>),
  allied: (<><path d="M6 4.5v5a4 4 0 0 0 8 0v-5" /><path d="M10 13.5v1.5a4.5 4.5 0 0 0 9 0v-1" /><circle cx="19" cy="11.5" r="2.4" /></>),
  'early-childhood': (<><rect x="4.5" y="12.5" width="7" height="7" rx="1" /><rect x="12.5" y="12.5" width="7" height="7" rx="1" /><rect x="8.5" y="4.5" width="7" height="7" rx="1" /></>),
  meal: (<><path d="M4.5 13h15a7.5 7.5 0 0 1-15 0z" /><path d="M9.5 9.5c0-1.2 1-1.6 1-2.8M13.5 9.5c0-1.2 1-1.6 1-2.8" /></>),
  medication: (<><path d="M5.5 13.1 13.1 5.5a3.7 3.7 0 0 1 5.2 5.2l-7.6 7.6a3.7 3.7 0 0 1-5.2-5.2z" /><path d="M9.3 9.3l5.2 5.2" /></>),
  family: (<><circle cx="9" cy="7.5" r="2.8" /><circle cx="16.5" cy="9.5" r="2" /><path d="M3.5 19.5c.6-3.4 2.8-5.3 5.5-5.3 2 0 3.7 1 4.6 2.9" /><path d="M13.6 19.5c.4-2.4 1.7-3.7 3.4-3.7s3 1.3 3.4 3.7" /></>),
  group: (<><circle cx="12" cy="5.5" r="1.6" /><circle cx="18.5" cy="12" r="1.6" /><circle cx="12" cy="18.5" r="1.6" /><circle cx="5.5" cy="12" r="1.6" /><circle cx="12" cy="12" r="2.4" /></>),
  transitions: (<><path d="M4.5 9a8 8 0 0 1 13.8-2.6L21 9" /><path d="M21 4.5V9h-4.5" /><path d="M19.5 15a8 8 0 0 1-13.8 2.6L3 15" /><path d="M3 19.5V15h4.5" /></>),
  behaviour: (<><rect x="3.5" y="4.5" width="17" height="12" rx="3" /><path d="M8.5 16.5v3.5l4-3.5" /><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" /></>),
  'plan-mgmt': (<><path d="M4.5 19.5h15" /><path d="M7.5 19.5v-6M12 19.5V8M16.5 19.5v-9" /></>),
}

export default function Icon({ name, size = 22, strokeWidth = 1.75, className = '' }) {
  const glyph = PATHS[name]
  if (!glyph) return null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyph}
    </svg>
  )
}
