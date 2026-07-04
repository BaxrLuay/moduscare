'use client'
import { useState } from 'react'

export default function Tabs({ tabs, defaultTab = 0 }) {
  const [active, setActive] = useState(defaultTab)

  return (
    <div>
      <div className="tab-list">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className="tab-btn"
            data-active={active === i ? 'true' : 'false'}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs[active]?.content}</div>
    </div>
  )
}
