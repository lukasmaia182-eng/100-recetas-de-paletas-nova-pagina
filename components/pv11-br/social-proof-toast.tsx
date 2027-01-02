"use client"

import { useEffect, useState } from "react"

const FIRST_DELAY_MS = 4000
const VISIBLE_MS = 5000
const CYCLE_MIN_MS = 20_000
const CYCLE_MAX_MS = 30_000

const NAMES = [
  "Ana",
  "Maria",
  "Carla",
  "Juliana",
  "Fernanda",
  "Camila",
  "Patrícia",
  "Mariana",
  "Roberta",
  "Beatriz",
  "Larissa",
  "Aline",
  "Vanessa",
  "Sandra",
  "Cláudia",
  "Daniela",
  "Renata",
  "Letícia",
  "Adriana",
  "Simone",
  "Tatiane",
  "Priscila",
  "Débora",
  "Rafaela",
  "Bruno",
  "Lucas",
  "Thiago",
  "Rodrigo",
]

const INITIALS = ["S.", "M.", "O.", "L.", "C.", "A.", "R.", "P.", "F.", "G.", "B.", "T.", "N.", "D."]

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

export function SocialProofToast() {
  const [buyer, setBuyer] = useState("")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let alive = true
    let hideTimer: number | undefined
    let cycleTimer: number | undefined

    const cycle = () => {
      if (!alive) return
      setBuyer(`${pick(NAMES)} ${pick(INITIALS)}`)
      setVisible(true)
      hideTimer = window.setTimeout(() => {
        if (alive) setVisible(false)
      }, VISIBLE_MS)
      cycleTimer = window.setTimeout(cycle, CYCLE_MIN_MS + Math.floor(Math.random() * (CYCLE_MAX_MS - CYCLE_MIN_MS + 1)))
    }

    cycleTimer = window.setTimeout(cycle, FIRST_DELAY_MS)
    return () => {
      alive = false
      if (hideTimer !== undefined) window.clearTimeout(hideTimer)
      if (cycleTimer !== undefined) window.clearTimeout(cycleTimer)
    }
  }, [])

  return (
    <div className={`sp-toast${visible ? " show" : ""}`} role="status" aria-live="polite">
      <span className="sp-ic">✓</span>
      <div className="sp-body">
        <span>
          <span className="sp-name">{buyer}</span> comprou o{" "}
          <strong>100 Bolos Sorvetes Artesanais™</strong>
        </span>
        <span className="sp-when">
          <span className="sp-dot" /> agora mesmo
        </span>
      </div>
    </div>
  )
}
