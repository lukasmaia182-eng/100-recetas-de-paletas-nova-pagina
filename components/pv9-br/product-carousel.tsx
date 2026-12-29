"use client"

import { CarouselToggleButton } from "./carousel-toggle-button"
import { PRODUCT_SHOWCASE } from "./data"
import { useAutoCarousel } from "./use-auto-carousel"

const IMAGE_SIZES = "(max-width: 639px) 78vw, 310px"

export function ProductCarousel() {
  const { rootRef, playing, isScrolling, toggle } = useAutoCarousel<HTMLDivElement>()

  return (
    <div ref={rootRef} className="w-full min-w-0 overflow-hidden">
      <div
        className="carousel-viewport"
        aria-label="Estilos variados de bolos sorvetes artesanais e embalagens para venda"
        data-playing={playing ? "true" : "false"}
      >
        <div className={`carousel-track pv1-product-carousel-track ${isScrolling ? "is-playing carousel-left" : ""}`}>
          {[0, 1].map((group) => (
            <div key={group} className="carousel-group" aria-hidden={group === 1}>
              {PRODUCT_SHOWCASE.map((item) => (
                <article
                  key={`${group}-${item.image.src}`}
                  className="pv1-product-carousel-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-lime/70 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                    <img
                      src={item.image.src}
                      srcSet={item.image.srcSet}
                      sizes={IMAGE_SIZES}
                      width={item.image.width}
                      height={item.image.height}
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
      <CarouselToggleButton playing={playing} onToggle={toggle} />
    </div>
  )
}
