"use client"

import { useEffect } from "react"

const OFFER_ANCHOR = "#oferta"
const OFFER_SCROLL_OFFSET = 70
const OFFER_SCROLL_TICKS = 5
const CHECKOUT_PREFIX = "https://pay.cakto.com.br/"

function revealOnScroll(root: HTMLElement) {
  const nodes = root.querySelectorAll<HTMLElement>(".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger")

  if (typeof IntersectionObserver === "undefined") {
    nodes.forEach((node) => node.classList.add("in"))
    return () => {}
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

  nodes.forEach((node) => observer.observe(node))
  return () => observer.disconnect()
}

function scrollToOffer() {
  const offer = document.getElementById("oferta")
  if (!offer) return

  const targetTop = () => offer.getBoundingClientRect().top + window.pageYOffset - OFFER_SCROLL_OFFSET
  window.scrollTo({ top: targetTop(), behavior: "smooth" })

  let ticks = 0
  const interval = window.setInterval(() => {
    ticks += 1
    const top = targetTop()
    if (Math.abs(window.pageYOffset - top) > 4) window.scrollTo({ top, behavior: "smooth" })
    if (ticks >= OFFER_SCROLL_TICKS) window.clearInterval(interval)
  }, 250)
}

function withCurrentQuery(url: string) {
  const { search } = window.location
  if (!search) return url
  return url.includes("?") ? `${url}&${search.slice(1)}` : `${url}${search}`
}

export function Pv11Effects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pv11-root")
    if (!root) return
    return revealOnScroll(root)
  }, [])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a")
      if (!anchor) return
      const href = anchor.getAttribute("href")

      if (href === OFFER_ANCHOR) {
        event.preventDefault()
        scrollToOffer()
        return
      }

      if (href?.startsWith(CHECKOUT_PREFIX)) {
        event.preventDefault()
        window.location.href = withCurrentQuery(href)
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  return null
}
