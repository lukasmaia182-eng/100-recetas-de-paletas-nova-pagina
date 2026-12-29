"use client"

import { Pause, Play } from "lucide-react"

type CarouselToggleButtonProps = {
  playing: boolean
  onToggle: () => void
}

export function CarouselToggleButton({ playing, onToggle }: CarouselToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 font-body text-xs font-medium text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      {playing ? "Pausar movimento" : "Retomar movimento"}
    </button>
  )
}
