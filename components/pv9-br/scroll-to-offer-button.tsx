"use client"

import type { MouseEvent, ReactNode } from "react"
import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

type ScrollToOfferButtonProps = {
  className?: string
  children: ReactNode
  subLabel?: string
  variant?: "default" | "cta"
}

export function ScrollToOfferButton({
  className = "",
  children,
  subLabel,
  variant = "default",
}: ScrollToOfferButtonProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("oferta")
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: "smooth", block: "start" })
    if (window.location.hash !== "#oferta") {
      window.history.replaceState(null, "", "#oferta")
    }
  }

  if (variant === "cta") {
    return (
      <a
        href="#oferta"
        onClick={handleClick}
        className={cn(
          "group relative flex w-full flex-col items-center justify-center rounded-full bg-verde-cta px-6 py-4 text-center font-display text-lg font-extrabold text-white no-underline shadow-lg shadow-verde-cta/30 transition-transform hover:bg-verde-cta-dark active:scale-95 sm:text-xl",
          "animate-cta-pulse",
          className,
        )}
      >
        <span className="leading-tight">{children}</span>
        {subLabel ? (
          <span className="text-xs font-semibold text-white/85 sm:text-sm">{subLabel}</span>
        ) : null}
      </a>
    )
  }

  return (
    <a
      href="#oferta"
      onClick={handleClick}
      className={`group flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-technical px-4 py-2.5 text-center font-display text-[13px] font-black uppercase leading-tight tracking-wide text-primary-foreground no-underline shadow-[var(--shadow-cta)] transition-all hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-14 sm:gap-3 sm:px-5 sm:py-3 sm:text-sm ${className}`}
    >
      {children}
      <ArrowDown
        className="size-4 shrink-0 transition-transform group-hover:translate-y-1 sm:size-5"
        aria-hidden="true"
      />
    </a>
  )
}
