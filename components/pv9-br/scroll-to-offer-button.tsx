"use client"

import type { ReactNode } from "react"
import { ArrowDown } from "lucide-react"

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
      className={`group flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-technical px-4 py-2.5 text-center font-display text-[13px] font-black uppercase leading-tight tracking-wide text-primary-foreground shadow-[var(--shadow-cta)] transition-all hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-14 sm:gap-3 sm:px-5 sm:py-3 sm:text-sm ${className}`}
    >
      {children}
      <ArrowDown
        className="size-4 shrink-0 transition-transform group-hover:translate-y-1 sm:size-5"
        aria-hidden="true"
      />
    </button>
  )
}
