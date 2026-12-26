"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import type { ProductCard, RecipeCard } from "./data"

function useMarqueePlayback() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return { containerRef, playing, setPlaying, inView }
}

function MotionToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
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

export function ProductCarousel({ items, label }: { items: ProductCard[]; label: string }) {
  const { containerRef, playing, setPlaying, inView } = useMarqueePlayback()

  return (
    <div ref={containerRef} className="w-full min-w-0 overflow-hidden">
      <div className="carousel-viewport" aria-label={label} data-playing={playing ? "true" : "false"}>
        <div className={`carousel-track pv1-product-carousel-track ${playing && inView ? "is-playing carousel-left" : ""}`}>
          {[0, 1].map((group) => (
            <div key={group} className="carousel-group" aria-hidden={group === 1}>
              {items.map((item) => (
                <article
                  key={`${group}-${item.image}`}
                  className="pv1-product-carousel-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/70 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                    <img
                      src={item.image}
                      srcSet={item.srcSet}
                      sizes="(max-width: 639px) 78vw, 310px"
                      width="900"
                      height="672"
                      alt={group === 0 ? item.alt : ""}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 text-left">
                    <p className="font-body text-[11px] font-bold text-technical tabular-nums">{item.label}</p>
                    <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-forest">{item.title}</h3>
                    <p className="mt-1 font-body text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <MotionToggle playing={playing} onToggle={() => setPlaying((value) => !value)} />
    </div>
  )
}

export function RecipeCarousel({ items, direction, label }: { items: RecipeCard[]; direction: "left" | "right"; label: string }) {
  const { containerRef, playing, setPlaying, inView } = useMarqueePlayback()

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-[480px] min-w-0 overflow-hidden">
      <div className="carousel-viewport" aria-label={label} data-playing={playing ? "true" : "false"}>
        <div className={`carousel-track ${playing && inView ? "is-playing" : ""} carousel-${direction}`}>
          {[0, 1].map((group) => (
            <div key={group} className="carousel-group" aria-hidden={group === 1}>
              {items.map((item) => (
                <figure key={`${group}-${item.image}`} className="carousel-card">
                  <img
                    src={item.image}
                    srcSet={item.srcSet}
                    sizes="(max-width: 639px) 67vw, 280px"
                    width="900"
                    height="1272"
                    alt={group === 0 ? `Prancha ilustrada: ${item.caption}` : ""}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/7] w-full rounded-lg object-cover shadow-[var(--shadow-card)]"
                  />
                  <figcaption className="sr-only">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <MotionToggle playing={playing} onToggle={() => setPlaying((value) => !value)} />
    </div>
  )
}
