'use client'
import { useEffect, useState } from 'react'

/*
  Address link that opens the visitor's native maps app: Apple Maps on
  iOS/macOS (iPadOS reports "Macintosh" in the UA, so it's covered too),
  Google Maps everywhere else. Server-renders the Google URL so the link
  works before hydration. The visible text stays the accessible name
  (WCAG 2.5.3); the new-tab behaviour is announced as extra text.
*/
export default function MapLink({ address, className, style, children }) {
  const [isApple, setIsApple] = useState(false)

  useEffect(() => {
    setIsApple(/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent))
  }, [])

  const query = encodeURIComponent(address)
  const href = isApple
    ? `https://maps.apple.com/?address=${query}`
    : `https://www.google.com/maps/search/?api=1&query=${query}`

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children ?? address}
      <span className="sr-only"> (opens in your maps app, in a new tab)</span>
    </a>
  )
}
