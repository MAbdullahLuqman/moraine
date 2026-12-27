'use client'

import { useRef, type ReactNode } from 'react'

// Adapted from React Bits Spotlight Card: https://reactbits.dev/components/spotlight-card
export function SpotlightCard({ children }: { children: ReactNode }) {
  const card = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={card}
      className="admin-spotlight-card"
      onMouseMove={(event) => {
        const bounds = card.current?.getBoundingClientRect()
        if (!bounds) return
        card.current?.style.setProperty(
          '--mouse-x',
          `${event.clientX - bounds.left}px`,
        )
        card.current?.style.setProperty(
          '--mouse-y',
          `${event.clientY - bounds.top}px`,
        )
      }}
    >
      {children}
    </div>
  )
}
