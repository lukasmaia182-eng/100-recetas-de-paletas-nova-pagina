"use client"

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react"
import { AppDemoSection } from "./app-demo-section"
import { AuthoritySection } from "./authority-section"
import { BenefitsSection } from "./benefits-section"
import { BonusesSection } from "./bonuses-section"
import { BUYER_INITIALS, BUYER_NAMES, HERO_SLIDES } from "./data"
import { FaqSection } from "./faq-section"
import { GuaranteeSection } from "./guarantee-section"
import { HeroCarousel } from "./hero-carousel"
import { OfferSection } from "./offer-section"
import { PainSection } from "./pain-section"
import { PrepareSection } from "./prepare-section"
import { PurchaseToast } from "./purchase-toast"
import { SocialProofSection } from "./social-proof-section"
import { TestimonialsSection } from "./testimonials-section"
import { UrgencyBar, type Countdown } from "./urgency-bar"

const pad2 = (value: number) => (value < 10 ? `0${value}` : String(value))

function withTrackingParams(url: string) {
  if (typeof window === "undefined") return url
  const search = window.location.search
  if (!search) return url
  return url.includes("?") ? `${url}&${search.slice(1)}` : `${url}${search}`
}

const randomItem = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)]
const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min

export function Pv11Landing() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [countdown, setCountdown] = useState<Countdown>({ h: "10", m: "25", s: "12" })
  const [validityDate, setValidityDate] = useState("01/01/2027")
  const [remainingSpots, setRemainingSpots] = useState(32)
  const [buyer, setBuyer] = useState("")
  const [toastVisible, setToastVisible] = useState(false)

  const scrollToOffer = useCallback((event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const offer = document.getElementById("oferta")
    if (!offer) return
    const targetTop = () => offer.getBoundingClientRect().top + window.pageYOffset - 70
    window.scrollTo({ top: targetTop(), behavior: "smooth" })
    let attempts = 0
    const retry = window.setInterval(() => {
      attempts += 1
      const top = targetTop()
      if (Math.abs(window.pageYOffset - top) > 4) {
        window.scrollTo({ top, behavior: "smooth" })
      }
      if (attempts >= 5) window.clearInterval(retry)
    }, 250)
  }, [])

  const handleCheckoutClick = useCallback(
    (url: string, event: ReactMouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      window.location.href = withTrackingParams(url)
    },
    [],
  )

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const elements = root.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger",
    )
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("in"))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = entry.target as HTMLElement
          if (target.classList.contains("stagger")) {
            Array.from(target.children).forEach((child, index) => {
              ;(child as HTMLElement).style.transitionDelay = `${index * 0.09}s`
            })
          }
          target.classList.add("in")
          observer.unobserve(target)
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateDate = () => {
      const now = new Date()
      setValidityDate(
        `${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`,
      )
    }
    const updateCountdown = () => {
      const now = new Date()
      const endOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        23,
        59,
        59,
      )
      const remaining = Math.max(0, Math.floor((endOfDay.getTime() - now.getTime()) / 1000))
      setCountdown({
        h: pad2(Math.floor(remaining / 3600)),
        m: pad2(Math.floor((remaining % 3600) / 60)),
        s: pad2(remaining % 60),
      })
    }
    updateDate()
    updateCountdown()
    const timer = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSpots((current) => (current > 5 ? current - 1 : current))
    }, 20000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let active = true
    let hideTimer: number | undefined
    let nextTimer: number | undefined
    const scheduleNext = () => {
      if (!active) return
      setBuyer(`${randomItem(BUYER_NAMES)} ${randomItem(BUYER_INITIALS)}`)
      setToastVisible(true)
      hideTimer = window.setTimeout(() => {
        if (active) setToastVisible(false)
      }, 5000)
      nextTimer = window.setTimeout(scheduleNext, randomBetween(20000, 30000))
    }
    nextTimer = window.setTimeout(scheduleNext, 4000)
    return () => {
      active = false
      if (hideTimer) window.clearTimeout(hideTimer)
      if (nextTimer) window.clearTimeout(nextTimer)
    }
  }, [])

  return (
    <div ref={rootRef} className="pv11-root">
      <link
        rel="preload"
        as="image"
        href={HERO_SLIDES[0].image}
        fetchPriority="high"
        type="image/webp"
      />
      <UrgencyBar countdown={countdown} />
      <HeroCarousel onOfferClick={scrollToOffer} />
      <TestimonialsSection />
      <PainSection />
      <AppDemoSection />
      <AuthoritySection />
      <PrepareSection onOfferClick={scrollToOffer} />
      <BenefitsSection />
      <BonusesSection onOfferClick={scrollToOffer} />
      <SocialProofSection />
      <OfferSection validityDate={validityDate} onCheckoutClick={handleCheckoutClick} />
      <GuaranteeSection />
      <FaqSection remainingSpots={remainingSpots} onOfferClick={scrollToOffer} />
      <PurchaseToast buyer={buyer} visible={toastVisible} />
    </div>
  )
}
