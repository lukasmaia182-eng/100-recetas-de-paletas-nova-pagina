"use client"

import { CarouselToggleButton } from "./carousel-toggle-button"
import type { SheetSample } from "./data"
import { useAutoCarousel } from "./use-auto-carousel"

const IMAGE_SIZES = "(max-width: 639px) 67vw, 280px"

type ProjectCarouselProps = {
  items: SheetSample[]
  direction: "left" | "right"
  label: string
}

export function ProjectCarousel({ items, direction, label }: ProjectCarouselProps) {
  const { rootRef, playing, isScrolling, toggle } = useAutoCarousel<HTMLDivElement>()

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[480px] min-w-0 overflow-hidden">
      <div
        className="carousel-viewport"
        aria-label={label}
        data-playing={playing ? "true" : "false"}
      >
        <div
          className={`carousel-track ${isScrolling ? "is-playing" : ""} ${direction === "right" ? "carousel-right" : "carousel-left"}`}
        >
          {[0, 1].map((group) => (
            <div key={group} className="carousel-group" aria-hidden={group === 1}>
              {items.map((item) => (
                <figure key={`${group}-${item.image.src}`} className="carousel-card">
                  <img
                    src={item.image.src}
                    srcSet={item.image.srcSet}
                    sizes={IMAGE_SIZES}
                    width={item.image.width}
                    height={item.image.height}
                    alt={group === 0 ? `Prancha ilustrada: ${item.title}` : ""}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/7] w-full rounded-lg object-cover shadow-[var(--shadow-card)]"
                  />
                  <figcaption className="sr-only">{item.title}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <CarouselToggleButton playing={playing} onToggle={toggle} />
    </div>
  )
}
