import Icon from './Icon'

// Ticked list. A real <ul> so screen readers announce the item count.
export default function CheckList({ items, gap = '.75rem', fontSize, style }) {
  return (
    <ul className="check-list" style={{ gap, ...style }}>
      {items.map(item => (
        <li key={item} className="check-row" style={fontSize ? { fontSize } : undefined}>
          <span className="check-icon" aria-hidden="true"><Icon name="check" size={11} strokeWidth={2.5} /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
