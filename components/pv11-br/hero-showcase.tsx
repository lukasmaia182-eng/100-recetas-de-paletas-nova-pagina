"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import { ArrowRight, ChevronLeft, ChevronRight, Snowflake } from "lucide-react"

const ROTATION_MS = 2000
const SWIPE_THRESHOLD = 55
const DRAG_FACTOR = 0.32

type Flavor = {
  id: string
  indexLabel: string
  seriesLabel: string
  giantWord: string
  headline: string
  description: string
  meta: string
  ctaLabel: string
  image: string
  imageAlt: string
  cropClass: string
  bgStyle: string
  glowColor: string
  ringColor: string
  accentText: string
  ctaBg: string
  ctaText: string
  notes: { label: string; value: string }[]
}

const FLAVORS: Flavor[] = [
  {
    id: "pistache",
    indexLabel: "01",
    seriesLabel: "Linha Dubai · 12–14 fatias",
    giantWord: "PISTACHE",
    headline: "Camadas de vitrine no freezer.",
    description:
      "Bolo macio de cacau, sorvete aveludado de pistache, crocante de kataifi e ganache brilhante. Parte das 100 receitas ilustradas em gramas e mL.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/images/pv11-hero-dubai-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal Dubai de pistache com camadas de cacau, crocante kataifi e ganache em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #1f8a50 0%, #0d4b2b 48%, #052113 100%)",
    glowColor: "rgba(130, 235, 148, 0.30)",
    ringColor: "rgba(205, 248, 214, 0.24)",
    accentText: "#c9f5d0",
    ctaBg: "#f3fff5",
    ctaText: "#0a3b22",
    notes: [
      { label: "Camada", value: "Sorvete de pistache" },
      { label: "Crocante", value: "Kataifi dourado" },
      { label: "Freezer", value: "Corte limpo a −18 °C" },
    ],
  },
  {
    id: "morango",
    indexLabel: "02",
    seriesLabel: "Clássico Campeão · 12–14 fatias",
    giantWord: "MORANGO",
    headline: "Cremosidade que vende todo dia.",
    description:
      "Massa clara super fofinha com sorvete cremoso de Ninho, mescla rubi de morango e calda brilhante. Receita testada sem sorveteira.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/images/pv11-hero-morango-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal de morango com Ninho fatiado em camadas com calda brilhante em prato preto fosco",
    cropClass: "object-[50%_53%] scale-[1.08]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #a81c36 0%, #610d1e 48%, #28060e 100%)",
    glowColor: "rgba(255, 108, 128, 0.34)",
    ringColor: "rgba(255, 210, 216, 0.24)",
    accentText: "#ffccd4",
    ctaBg: "#fff6f7",
    ctaText: "#4f0b19",
    notes: [
      { label: "Camada", value: "Ninho + morango" },
      { label: "Cobertura", value: "Calda rubi fresca" },
      { label: "Freezer", value: "Zero cristais de gelo" },
    ],
  },
  {
    id: "maracuja",
    indexLabel: "03",
    seriesLabel: "Frutas Tropicais · 12–14 fatias",
    giantWord: "MARACUJÁ",
    headline: "Azedinho trufado e irresistível.",
    description:
      "Equilíbrio perfeito entre chocolate trufado intenso, sorvete aerado de maracujá e calda com sementes frescas. Pronto para festas e delivery.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/images/pv11-hero-maracuja-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal de maracujá trufado com ganache e calda com sementes em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #c9800c 0%, #6e4105 48%, #2e1902 100%)",
    glowColor: "rgba(255, 206, 92, 0.32)",
    ringColor: "rgba(255, 236, 179, 0.25)",
    accentText: "#ffe8ad",
    ctaBg: "#fffaf0",
    ctaText: "#4d2d04",
    notes: [
      { label: "Base", value: "Cacau + ganache" },
      { label: "Sorvete", value: "Mousse tropical" },
      { label: "Cobertura", value: "Calda com sementes" },
    ],
  },
  {
    id: "redvelvet",
    indexLabel: "04",
    seriesLabel: "Linha Especial · 12–14 fatias",
    giantWord: "VELVET",
    headline: "Acabamento de confeitaria fina.",
    description:
      "Camadas marcantes de Red Velvet intercaladas com sorvete de cream cheese e mescla de framboesa. Fichas visuais passo a passo.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/images/pv11-hero-redvelvet-plate.jpg",
    imageAlt: "Bolo sorvete artesanal Red Velvet com framboesa em camadas sobre prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.08]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #8e1543 0%, #4d0a24 48%, #220410 100%)",
    glowColor: "rgba(244, 114, 162, 0.30)",
    ringColor: "rgba(255, 204, 224, 0.24)",
    accentText: "#ffc8de",
    ctaBg: "#fff5f9",
    ctaText: "#460921",
    notes: [
      { label: "Massa", value: "Red Velvet macia" },
      { label: "Recheio", value: "Cream cheese gelado" },
      { label: "Calda", value: "Framboesa fresca" },
    ],
  },
]

function orbitOffset(index: number, active: number, total: number) {
  let offset = (index - active + total) % total
  if (offset > total / 2) offset -= total
  return offset
}

export function HeroShowcase() {
  const [active, setActive] = useState(0)
  const [spin, setSpin] = useState(0)
  const [paused, setPaused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const pointerStartX = useRef<number | null>(null)

  const total = FLAVORS.length
  const flavor = FLAVORS[active] ?? FLAVORS[0]

  const goTo = useCallback(
    (index: number) => {
      const next = ((index % total) + total) % total
      setActive(next)
      setSpin((value) => value + 1)
    },
    [total],
  )
  const next = useCallback(() => goTo(active + 1), [active, goTo])
  const prev = useCallback(() => goTo(active - 1), [active, goTo])

  useEffect(() => {
    if (paused || dragging) return
    const interval = window.setInterval(() => {
      setActive((value) => (value + 1) % total)
      setSpin((value) => value + 1)
    }, ROTATION_MS)
    return () => window.clearInterval(interval)
  }, [paused, dragging, total])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("button, a")) return
    pointerStartX.current = event.clientX
    setDragging(true)
    setDragOffset(0)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    setDragOffset(event.clientX - pointerStartX.current)
  }

  const endDrag = () => {
    if (pointerStartX.current === null) return
    const offset = dragOffset
    pointerStartX.current = null
    setDragging(false)
    setDragOffset(0)
    if (offset <= -SWIPE_THRESHOLD) next()
    else if (offset >= SWIPE_THRESHOLD) prev()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      next()
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      prev()
    }
  }

  return (
    <section
      className="pv5-cinematic-hero relative isolate flex min-h-[calc(100svh-42px)] w-full flex-col justify-between overflow-x-clip overflow-y-hidden text-white outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false)
        endDrag()
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label="Apresentação interativa dos 100 Bolos Sorvetes Artesanais™"
    >
      {FLAVORS.map((item) => (
        <div
          key={item.id}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 transition-opacity duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ background: item.bgStyle, opacity: item.id === flavor.id ? 1 : 0 }}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-20 h-[min(78vw,640px)] w-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ background: flavor.glowColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(circle at 50% 48%, transparent 38%, rgba(0,0,0,0.42) 100%)" }}
      />

      <header className="relative z-30 mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-5 py-4 sm:gap-8 sm:px-8 sm:py-5">
        <a
          href="#oferta"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/25 sm:size-9">
            <Snowflake className="size-4 sm:size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-black uppercase tracking-[0.07em] sm:text-sm">
            Bolos Sorvetes
          </span>
        </a>
        <a
          href="#oferta"
          className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          Ver planos
        </a>
      </header>

      <div
        className="relative z-20 flex flex-1 cursor-grab flex-col items-center justify-center px-4 pb-2 pt-1 select-none active:cursor-grabbing sm:px-8 sm:pt-0"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <h1 className="sr-only">
          100 receitas ilustradas de Bolos Sorvetes Artesanais™ para encantar e vender mesmo começando do zero
        </h1>
        <p
          className="relative z-30 mb-1 text-center font-body text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 sm:mb-2 sm:text-[11px]"
          style={{ color: flavor.accentText }}
        >
          100 Bolos Sorvetes Artesanais™ · Edição Verão 2027
        </p>

        <div className="relative flex h-[clamp(270px,46vw,500px)] w-full max-w-[1380px] items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[6%] z-10 flex items-center justify-center overflow-hidden sm:top-[2%]"
          >
            <span
              key={`word-${flavor.id}`}
              className="pv5-giant-word whitespace-nowrap text-center font-display text-[clamp(3.3rem,15vw,11.6rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white/95"
              style={{ textShadow: "0 18px 42px rgba(0, 0, 0, 0.34)" }}
            >
              {flavor.giantWord}
            </span>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            className="pointer-events-none absolute left-1/2 top-[58%] z-10 w-[min(122%,1260px)] -translate-x-1/2 -translate-y-1/2 overflow-visible"
            fill="none"
          >
            <ellipse cx="600" cy="210" rx="540" ry="140" stroke={flavor.ringColor} strokeWidth="1.25" />
            <ellipse
              cx="600"
              cy="210"
              rx="420"
              ry="108"
              stroke={flavor.ringColor}
              strokeWidth="1"
              strokeDasharray="3 8"
              opacity="0.7"
            />
          </svg>

          <aside
            aria-label="Notas da receita em destaque"
            className="pointer-events-none absolute right-2 top-[56%] z-30 hidden -translate-y-1/2 flex-col gap-3 text-right lg:right-6 xl:flex"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: flavor.accentText }}>
              Em destaque
            </p>
            {flavor.notes.map((note) => (
              <div key={`${flavor.id}-${note.label}`} className="pv5-copy-fade">
                <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/55">{note.label}</p>
                <p className="font-display text-xs font-bold text-white/95">{note.value}</p>
              </div>
            ))}
          </aside>

          {FLAVORS.map((item, index) => {
            const offset = orbitOffset(index, active, total)
            const isActive = offset === 0
            const isNear = offset === -1 || offset === 1
            const isVisible = isActive || isNear
            const slot = isActive ? 0 : offset === -1 ? -1 : offset === 1 ? 1 : offset < 0 ? -2 : 2
            return (
              <button
                key={item.id}
                type="button"
                aria-label={isActive ? `${item.giantWord} — receita em destaque` : `Ver sabor ${item.giantWord}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (!isActive) goTo(index)
                }}
                tabIndex={isVisible ? 0 : -1}
                className={`pv5-plate-slot absolute top-[57%] left-1/2 rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 ${
                  isActive
                    ? "z-30 h-[clamp(220px,58vw,385px)] w-[clamp(220px,58vw,385px)] sm:h-[clamp(260px,36vw,395px)] sm:w-[clamp(260px,36vw,395px)]"
                    : "z-20 h-[clamp(140px,36vw,230px)] w-[clamp(140px,36vw,230px)] cursor-pointer sm:h-[clamp(160px,22vw,245px)] sm:w-[clamp(160px,22vw,245px)]"
                }`}
                style={{
                  transform: `translate(calc(-50% + ${slot} * var(--pv5-orbit-step, 340px) + ${
                    dragging ? dragOffset * DRAG_FACTOR : 0
                  }px), calc(-50% + ${isActive ? "0px" : "18px"})) scale(${isActive ? 1 : isNear ? 0.84 : 0.62})`,
                  opacity: isActive ? 1 : isNear ? 0.88 : 0,
                  pointerEvents: isVisible ? "auto" : "none",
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
                    style={{ boxShadow: "inset 0 2px 10px rgba(255,255,255,0.16), inset 0 -10px 26px rgba(0,0,0,0.48)" }}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative z-30 mx-auto grid w-full max-w-[1380px] gap-6 px-5 pb-6 pt-2 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:pb-10">
        <div key={`copy-${flavor.id}`} className="pv5-copy-fade max-w-lg text-center lg:text-left">
          <div
            className="flex items-center justify-center gap-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] lg:justify-start"
            style={{ color: flavor.accentText }}
          >
            <span className="tabular-nums">{flavor.indexLabel}</span>
            <span className="h-px w-8 bg-current opacity-55" aria-hidden="true" />
            <span>{flavor.seriesLabel}</span>
          </div>
          <h2
            className="mt-2 text-balance font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-black uppercase leading-[1.03] tracking-[-0.025em] text-white"
            style={{ lineHeight: 1.04, fontWeight: 900 }}
          >
            {flavor.headline}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md font-body text-sm leading-relaxed text-white/85 lg:mx-0">
            {flavor.description}
          </p>
          <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#oferta"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3 font-display text-xs font-black uppercase tracking-[0.1em] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:w-auto"
              style={{ backgroundColor: flavor.ctaBg, color: flavor.ctaText }}
            >
              <span>{flavor.ctaLabel}</span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2.5 font-body text-[11px] font-medium uppercase tracking-[0.12em] text-white/65">
            {flavor.meta}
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
              <ChevronLeft className="size-4 sm:size-5" aria-hidden="true" />
            </button>
            <span className="font-display text-xs font-bold tabular-nums tracking-[0.14em] text-white">
              {flavor.indexLabel}
              <span className="mx-1 text-white/45">/</span>
              <span className="text-white/65">{String(total).padStart(2, "0")}</span>
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Escolha um sabor em destaque">
              {FLAVORS.map((item, index) => {
                const isActive = index === active
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver ${item.giantWord}`}
                    onClick={() => goTo(index)}
                    className="relative flex size-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90"
                  >
                    {isActive ? (
                      <svg key={`ring-${spin}`} viewBox="0 0 24 24" aria-hidden="true" className="absolute inset-0 -rotate-90">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.6" />
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeDasharray="62.83"
                          className={`pv5-progress-ring ${paused || dragging ? "is-paused" : ""}`}
                          style={{ animationDuration: `${ROTATION_MS}ms` }}
                        />
                      </svg>
                    ) : null}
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
              <ChevronRight className="size-4 sm:size-5" aria-hidden="true" />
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
