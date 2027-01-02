"use client"

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react"
import { HERO_ROTATION_MS, HERO_SLIDES } from "./data"
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, SnowflakeIcon } from "./icons"

type HeroCarouselProps = {
  onOfferClick: (event: ReactMouseEvent<HTMLAnchorElement>) => void
}

function signedOffset(index: number, active: number, total: number) {
  let offset = (index - active + total) % total
  if (offset > total / 2) offset -= total
  return offset
}

export function HeroCarousel({ onOfferClick }: HeroCarouselProps) {
  const [active, setActive] = useState(0)
  const [rotation, setRotation] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragX, setDragX] = useState(0)
  const dragStart = useRef<number | null>(null)
  const total = HERO_SLIDES.length
  const slide = HERO_SLIDES[active] ?? HERO_SLIDES[0]

  const goToSlide = useCallback(
    (index: number) => {
      const next = ((index % total) + total) % total
      setActive(next)
      setRotation((current) => current + 1)
    },
    [total],
  )

  const next = useCallback(() => goToSlide(active + 1), [active, goToSlide])
  const prev = useCallback(() => goToSlide(active - 1), [active, goToSlide])

  useEffect(() => {
    if (hovered || dragging) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total)
      setRotation((current) => current + 1)
    }, HERO_ROTATION_MS)
    return () => window.clearInterval(timer)
  }, [hovered, dragging, total])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return
    dragStart.current = event.clientX
    setDragging(true)
    setDragX(0)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return
    setDragX(event.clientX - dragStart.current)
  }

  const handlePointerUp = () => {
    if (dragStart.current === null) return
    const distance = dragX
    dragStart.current = null
    setDragging(false)
    setDragX(0)
    if (distance <= -55) next()
    else if (distance >= 55) prev()
  }

  return (
    <section
      className="pv5-cinematic-hero relative isolate flex min-h-[calc(100svh-42px)] w-full flex-col justify-between overflow-x-clip overflow-y-hidden text-white outline-none"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          next()
        } else if (event.key === "ArrowLeft") {
          event.preventDefault()
          prev()
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        handlePointerUp()
      }}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      aria-label="Apresentação interativa dos 100 Bolos Sorvetes Artesanais™"
    >
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 transition-opacity duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ background: item.bgStyle, opacity: index === active ? 1 : 0 }}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-20 h-[min(78vw,640px)] w-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ background: slide.glowColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(circle at 50% 48%, transparent 38%, rgba(0,0,0,0.42) 100%)",
        }}
      />

      <header className="relative z-30 mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-5 py-4 sm:gap-8 sm:px-8 sm:py-5">
        <a
          href="#oferta"
          onClick={onOfferClick}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/25 sm:size-9">
            <SnowflakeIcon className="size-4 sm:size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-black uppercase tracking-[0.07em] sm:text-sm">
            Bolos Sorvetes
          </span>
        </a>
        <a
          href="#oferta"
          onClick={onOfferClick}
          className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          Ver planos
        </a>
      </header>

      <div
        className="relative z-20 flex flex-1 cursor-grab flex-col items-center justify-center px-4 pb-2 pt-1 select-none active:cursor-grabbing sm:px-8 sm:pt-0"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <h1 className="sr-only">
          100 receitas ilustradas de Bolos Sorvetes Artesanais™ para encantar e vender mesmo
          começando do zero
        </h1>
        <p
          className="relative z-30 mb-1 text-center font-body text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 sm:mb-2 sm:text-[11px]"
          style={{ color: slide.accentText }}
        >
          100 Bolos Sorvetes Artesanais™ · Edição Verão 2027
        </p>
        <div className="pv5-hero-stage relative flex h-[clamp(270px,46vw,500px)] w-full max-w-[1380px] items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[6%] z-10 flex items-center justify-center overflow-hidden sm:top-[2%]"
          >
            <span
              key={`word-${slide.id}`}
              className="pv5-giant-word whitespace-nowrap text-center font-display text-[clamp(3.3rem,15vw,11.6rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white/95"
              style={{ textShadow: "0 18px 42px rgba(0, 0, 0, 0.34)" }}
            >
              {slide.giantWord}
            </span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            className="pointer-events-none absolute left-1/2 top-[58%] z-10 w-[min(122%,1260px)] -translate-x-1/2 -translate-y-1/2 overflow-visible"
            fill="none"
          >
            <ellipse cx="600" cy="210" rx="540" ry="140" stroke={slide.ringColor} strokeWidth="1.25" />
            <ellipse
              cx="600"
              cy="210"
              rx="420"
              ry="108"
              stroke={slide.ringColor}
              strokeWidth="1"
              strokeDasharray="3 8"
              opacity="0.7"
            />
          </svg>
          <aside
            aria-label="Notas da receita em destaque"
            className="pointer-events-none absolute right-2 top-[56%] z-30 hidden -translate-y-1/2 flex-col gap-3 text-right lg:right-6 xl:flex"
          >
            <p
              className="font-body text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: slide.accentText }}
            >
              Em destaque
            </p>
            {slide.notes.map((note) => (
              <div key={`${slide.id}-${note.label}`} className="pv5-copy-fade">
                <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/55">
                  {note.label}
                </p>
                <p className="font-display text-xs font-bold text-white/95">{note.value}</p>
              </div>
            ))}
          </aside>
          {HERO_SLIDES.map((item, index) => {
            const offset = signedOffset(index, active, total)
            const isActive = offset === 0
            const isPrevious = offset === -1
            const isNext = offset === 1
            const isNear = isActive || isPrevious || isNext
            const slot = isActive ? 0 : isPrevious ? -1 : isNext ? 1 : offset < 0 ? -2 : 2

            return (
              <button
                key={item.id}
                type="button"
                aria-label={
                  isActive ? `${item.giantWord} — receita em destaque` : `Ver sabor ${item.giantWord}`
                }
                aria-pressed={isActive}
                onClick={() => {
                  if (!isActive) goToSlide(index)
                }}
                tabIndex={isNear ? 0 : -1}
                className={`pv5-plate-slot absolute top-[57%] left-1/2 rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 ${
                  isActive
                    ? "pv5-plate-active z-30 h-[clamp(220px,58vw,385px)] w-[clamp(220px,58vw,385px)] sm:h-[clamp(260px,36vw,395px)] sm:w-[clamp(260px,36vw,395px)]"
                    : "pv5-plate-side z-20 h-[clamp(140px,36vw,230px)] w-[clamp(140px,36vw,230px)] cursor-pointer sm:h-[clamp(160px,22vw,245px)] sm:w-[clamp(160px,22vw,245px)]"
                }`}
                style={{
                  transform: `translate(calc(-50% + ${slot} * var(--pv5-orbit-step, 340px) + ${
                    dragging ? dragX * 0.32 : 0
                  }px), calc(-50% + ${isActive ? "0px" : "18px"})) scale(${
                    isActive ? 1 : isNear ? 0.84 : 0.62
                  })`,
                  opacity: isActive ? 1 : isNear ? 0.88 : 0,
                  pointerEvents: isNear ? "auto" : "none",
                  filter: isActive ? "brightness(1.03)" : "brightness(0.84) saturate(0.95)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[7%] left-1/2 h-[14%] w-[82%] -translate-x-1/2 rounded-full bg-black/65 blur-xl"
                />
                <span
                  className={`relative block h-full w-full overflow-hidden rounded-full bg-[#111214] shadow-[0_32px_68px_-14px_rgba(0,0,0,0.78)] ring-1 ${
                    isActive ? "ring-white/25" : "ring-white/15"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "low"}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${item.cropClass} ${
                      isActive ? "" : "hover:scale-[1.14]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      boxShadow:
                        "inset 0 2px 10px rgba(255,255,255,0.16), inset 0 -10px 26px rgba(0,0,0,0.48)",
                    }}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="pv5-hero-footer relative z-30 mx-auto grid w-full max-w-[1380px] gap-6 px-5 pb-6 pt-2 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:pb-10">
        <div key={`copy-${slide.id}`} className="pv5-copy-fade max-w-lg text-center lg:text-left">
          <div
            className="flex items-center justify-center gap-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] lg:justify-start"
            style={{ color: slide.accentText }}
          >
            <span className="tabular-nums">{slide.indexLabel}</span>
            <span className="h-px w-8 bg-current opacity-55" aria-hidden="true" />
            <span>{slide.seriesLabel}</span>
          </div>
          <h2
            className="mt-2 text-balance font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-black uppercase leading-[1.03] tracking-[-0.025em] text-white"
            style={{ lineHeight: 1.04, fontWeight: 900 }}
          >
            {slide.headline}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md font-body text-sm leading-relaxed text-white/85 lg:mx-0">
            {slide.description}
          </p>
          <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#oferta"
              onClick={onOfferClick}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3 font-display text-xs font-black uppercase tracking-[0.1em] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:w-auto"
              style={{ backgroundColor: slide.ctaBg, color: slide.ctaText }}
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRightIcon
                className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
          <p className="mt-2.5 font-body text-[11px] font-medium uppercase tracking-[0.12em] text-white/65">
            {slide.meta}
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 lg:items-end">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Sabor anterior"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:size-11"
            >
              <ChevronLeftIcon className="size-4 sm:size-5" aria-hidden="true" />
            </button>
            <span className="font-display text-xs font-bold tracking-[0.14em] text-white tabular-nums">
              {slide.indexLabel}
              <span className="mx-1 text-white/45">/</span>
              <span className="text-white/65">{String(total).padStart(2, "0")}</span>
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Escolha um sabor em destaque">
              {HERO_SLIDES.map((item, index) => {
                const isActive = index === active
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver ${item.giantWord}`}
                    onClick={() => goToSlide(index)}
                    className="relative flex size-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90"
                  >
                    {isActive && (
                      <svg
                        key={`ring-${rotation}`}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="absolute inset-0 -rotate-90"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="rgba(255,255,255,0.28)"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeDasharray="62.83"
                          className={`pv5-progress-ring ${hovered || dragging ? "is-paused" : ""}`}
                          style={{ animationDuration: `${HERO_ROTATION_MS}ms` }}
                        />
                      </svg>
                    )}
                    <span
                      className={`block rounded-full transition-all ${
                        isActive ? "size-2 bg-white" : "size-1.5 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo sabor"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:size-11"
            >
              <ChevronRightIcon className="size-4 sm:size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/55">
            Arraste ou toque para trocar de sabor
          </p>
        </div>
      </div>
    </section>
  )
}
