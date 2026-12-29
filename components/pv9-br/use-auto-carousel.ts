"use client"

import { useEffect, useRef, useState } from "react"

export function useAutoCarousel<T extends HTMLElement>() {
  const [playing, setPlaying] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const rootRef = useRef<T>(null)

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: "120px",
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return {
    rootRef,
    playing,
    isScrolling: playing && isVisible,
    toggle: () => setPlaying((previous) => !previous),
  }
}
