"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { WPP_TESTIMONIALS } from "./data"

const AUTOPLAY_MS = 4200

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const timer = useRef<number | null>(null)

  const restartAutoplay = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      setIndex((current) => (current + 1) % WPP_TESTIMONIALS.length)
    }, AUTOPLAY_MS)
  }, [])

  useEffect(() => {
    restartAutoplay()
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current)
    }
  }, [restartAutoplay])

  const goTo = (target: number) => {
    const total = WPP_TESTIMONIALS.length
    setIndex((target + total) % total)
    restartAutoplay()
  }

  return (
    <section className="section wpp">
      <div className="container">
        <div className="section-head reveal">
          <h2>Veja quem já testou os 100 Bolos Sorvetes Artesanais™ 👇</h2>
        </div>
        <div className="carousel reveal-scale">
          <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {WPP_TESTIMONIALS.map((item) => (
              <div key={item.name} className="slide">
                <div className="wa-card">
                  <div className="wa-header">
                    <span className="wa-avatar" aria-hidden="true">
                      {item.initials}
                    </span>
                    <div className="wa-meta">
                      <strong>{item.name}</strong>
                      <span>{item.status}</span>
                    </div>
                  </div>
                  <div className="wa-body">
                    <div className="wa-bubble">
                      <img className="wa-photo" src={item.photo} alt={item.photoAlt} loading="eager" />
                      <div>{item.message}</div>
                      <span className="wa-time">{item.time}</span>
                    </div>
                    <div className="wa-bubble wa-reply">
                      <div>{item.reply}</div>
                      <span className="wa-time">{item.replyTime} ✓✓</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="car-arrow prev"
            aria-label="Depoimento anterior"
            onClick={() => goTo(index - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="car-arrow next"
            aria-label="Próximo depoimento"
            onClick={() => goTo(index + 1)}
          >
            ›
          </button>
          <div className="car-dots">
            {WPP_TESTIMONIALS.map((item, dotIndex) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Item ${dotIndex + 1}`}
                className={dotIndex === index ? "active" : ""}
                onClick={() => goTo(dotIndex)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
