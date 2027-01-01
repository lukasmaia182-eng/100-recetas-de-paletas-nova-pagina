"use client"

import type { ReactNode } from "react"
import { ArrowDown } from "lucide-react"
import { pv9CtaSurface } from "./cta-styles"

type ScrollToOfferButtonProps = {
  className?: string
  children: ReactNode
}

export function ScrollToOfferButton({ className = "", children }: ScrollToOfferButtonProps) {
  const handleClick = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group flex min-h-14 w-full items-center justify-center gap-2.5 px-6 py-3.5 text-center font-display text-base font-extrabold uppercase leading-tight tracking-wide sm:min-h-16 sm:gap-3 sm:text-lg ${pv9CtaSurface} ${className}`}
    >
      {children}
      <ArrowDown
        className="size-4 shrink-0 transition-transform group-hover:translate-y-1 sm:size-5"
        aria-hidden="true"
      />
    </button>
  )
}
