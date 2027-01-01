"use client"

import { Pause, Play } from "lucide-react"
import { pv9CtaSurface } from "./cta-styles"

type CarouselToggleButtonProps = {
  playing: boolean
  onToggle: () => void
}

export function CarouselToggleButton({ playing, onToggle }: CarouselToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`mx-auto mt-4 flex min-h-11 items-center gap-2 px-4 font-display text-xs font-extrabold uppercase tracking-wide ${pv9CtaSurface}`}
    >
      {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      {playing ? "Pausar movimento" : "Retomar movimento"}
    </button>
  )
}
