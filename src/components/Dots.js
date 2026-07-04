export default function Dots({ className = '' }) {
  return (
    <span className={`dots ${className}`} aria-hidden="true">
      <span /><span /><span />
    </span>
  )
}
