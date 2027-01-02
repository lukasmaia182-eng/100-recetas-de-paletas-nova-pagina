"use client"

import { useEffect, useState } from "react"

type Remaining = { hours: string; minutes: string; seconds: string }

function pad(value: number) {
  return value < 10 ? `0${value}` : String(value)
}

function remainingUntilEndOfDay(): Remaining {
  const now = new Date()
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
  const seconds = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000))
  return {
    hours: pad(Math.floor(seconds / 3600)),
    minutes: pad(Math.floor((seconds % 3600) / 60)),
    seconds: pad(seconds % 60),
  }
}

export function UrgencyBar() {
  const [remaining, setRemaining] = useState<Remaining>({ hours: "10", minutes: "25", seconds: "12" })

  useEffect(() => {
    setRemaining(remainingUntilEndOfDay())
    const interval = window.setInterval(() => setRemaining(remainingUntilEndOfDay()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="urgency-bar">
      <span className="clock" aria-hidden="true">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      </span>
      <span className="urgency-text">
        <span className="u-label">Edição Verão 2027 • Oferta expira em</span>
        <span className="u-timer">
          <span>{remaining.hours}</span>
          <span className="sep">:</span>
          <span>{remaining.minutes}</span>
          <span className="sep">:</span>
          <span>{remaining.seconds}</span>
        </span>
      </span>
    </div>
  )
}
