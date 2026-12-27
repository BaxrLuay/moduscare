// Hand-drawn doodles: the playful layer that sits around photos and headings.
// Purely decorative (aria-hidden). Position them with `style`; `depth` sets how
// far they drift with the pointer (see PointerTilt), `spin` their resting tilt.

const PATHS = {
  squiggle: {
    viewBox: '0 0 120 40',
    stroke: true,
    d: 'M4 26 C 16 4, 28 4, 34 20 S 52 38, 60 20 S 80 2, 88 18 S 108 36, 116 14',
  },
  loop: {
    viewBox: '0 0 120 60',
    stroke: true,
    d: 'M4 44 C 20 44, 26 10, 42 12 C 58 14, 46 46, 34 40 C 22 34, 52 8, 70 16 C 88 24, 74 50, 62 44 C 50 38, 84 10, 116 22',
  },
  zigzag: {
    viewBox: '0 0 100 30',
    stroke: true,
    d: 'M4 22 L 18 8 L 32 22 L 46 8 L 60 22 L 74 8 L 88 22 L 96 14',
  },
  star: {
    viewBox: '0 0 40 40',
    d: 'M20 2 L 24.5 14.5 L 38 15.5 L 27.5 24 L 31 37.5 L 20 30 L 9 37.5 L 12.5 24 L 2 15.5 L 15.5 14.5 Z',
  },
  sparkle: {
    viewBox: '0 0 40 40',
    d: 'M20 0 C 21.5 13, 27 18.5, 40 20 C 27 21.5, 21.5 27, 20 40 C 18.5 27, 13 21.5, 0 20 C 13 18.5, 18.5 13, 20 0 Z',
  },
  heart: {
    viewBox: '0 0 40 36',
    d: 'M20 34 C 8 25, 1 18, 2 10 C 3 3, 12 0, 20 8 C 28 0, 37 3, 38 10 C 39 18, 32 25, 20 34 Z',
  },
  dots: {
    viewBox: '0 0 60 20',
    circles: [[8, 10], [30, 10], [52, 10]],
  },
}

export default function Doodle({
  kind = 'squiggle',
  color = 'var(--color-gold)',
  size = 80,
  depth = 0,
  spin = 0,
  twinkle = false,
  float = false,
  strokeWidth = 5,
  className = '',
  style = {},
}) {
  const p = PATHS[kind]
  const [, , w, h] = p.viewBox.split(' ').map(Number)
  const classes = ['doodle', twinkle && 'doodle--twinkle', float && 'doodle--float', className].filter(Boolean).join(' ')

  return (
    <span
      aria-hidden="true"
      className={classes}
      style={{ '--depth': `${depth}px`, '--rot': `${spin}deg`, width: size, height: size * (h / w), ...style }}
    >
      <svg viewBox={p.viewBox} width="100%" height="100%" focusable="false">
        {p.circles
          ? p.circles.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="7" fill={color} />)
          : p.stroke
            ? <path d={p.d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            : <path d={p.d} fill={color} />}
      </svg>
    </span>
  )
}
