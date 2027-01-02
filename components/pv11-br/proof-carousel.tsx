"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const AUTOPLAY_MS = 4200

type Proof = {
  initials: string
  name: string
  status: string
  photo: string
  photoAlt: string
  message: string
  time: string
  reply: string
  replyTime: string
}

const PROOFS: Proof[] = [
  {
    initials: "CM",
    name: "Camila M.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv9-prova-fatia-casa.webp",
    photoAlt: "Fatia de bolo sorvete artesanal feito em casa",
    message:
      "Gente, fiz o primeiro bolo sorvete ontem seguindo a ficha em gramas. A fatia saiu lisinha, super cremosa e não ficou dura igual pedra!",
    time: "14:22",
    reply: "Que resultado lindo, Camila! O segredo da base equilibrada faz toda diferença.",
    replyTime: "14:24",
  },
  {
    initials: "PR",
    name: "Patrícia R.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv9-prova-encomendas.webp",
    photoAlt: "Caixas de bolos sorvetes artesanais prontos para entrega",
    message:
      "Usei o guia de embalagens pra montar minhas caixas e postei no status. Em um fim de semana já fechei encomendas pra família toda!",
    time: "16:08",
    reply: "Apresentação de vitrine conquista na hora! Parabéns pelo capricho.",
    replyTime: "16:11",
  },
  {
    initials: "JS",
    name: "Juliana S.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv11-bolo-morango-ninho.webp",
    photoAlt: "Fatia de bolo sorvete de morango com Ninho",
    message:
      "O de Morango com Ninho virou o favorito aqui em casa. Nunca imaginei acertar essa cremosidade sem sorveteira.",
    time: "11:45",
    reply: "Esse é sucesso garantido nos dias quentes!",
    replyTime: "11:47",
  },
  {
    initials: "FA",
    name: "Fernanda A.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv9-prova-festa.webp",
    photoAlt: "Mesa de festa com bolo sorvete artesanal decorado",
    message:
      "Levei no almoço de domingo e ninguém acreditou que fiz na minha cozinha. Todo mundo pediu a receita na hora!",
    time: "18:30",
    reply: "Nada melhor do que ouvir esses elogios na mesa!",
    replyTime: "18:33",
  },
  {
    initials: "RC",
    name: "Renata C.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv11-bolo-chocolate-doce-leite.webp",
    photoAlt: "Fatia de bolo sorvete de chocolate com doce de leite",
    message:
      "O passo a passo com fotos deixa impossível errar. Segui a dica de corte e cada fatia saiu perfeita!",
    time: "19:14",
    reply: "Esse acabamento faz parecer doce de confeitaria fina.",
    replyTime: "19:16",
  },
  {
    initials: "LB",
    name: "Larissa B.",
    status: "aluna • Edição Verão 2027",
    photo: "/images/opt/pv11-bolo-limao-suspiro.webp",
    photoAlt: "Fatia de bolo sorvete de limão com suspiro",
    message:
      "O de Limão com Suspiro ficou leve, refrescante e lindo demais! Já imprimi minhas fichas favoritas.",
    time: "20:05",
    reply: "Perfeito para o verão! Ótimos preparos, Larissa.",
    replyTime: "20:08",
  },
]

export function ProofCarousel() {
  const [active, setActive] = useState(0)
  const autoplay = useRef<number | null>(null)

  const restartAutoplay = useCallback(() => {
    if (autoplay.current !== null) window.clearInterval(autoplay.current)
    autoplay.current = window.setInterval(() => {
      setActive((value) => (value + 1) % PROOFS.length)
    }, AUTOPLAY_MS)
  }, [])

  useEffect(() => {
    restartAutoplay()
    return () => {
      if (autoplay.current !== null) window.clearInterval(autoplay.current)
    }
  }, [restartAutoplay])

  const goTo = (index: number) => {
    const total = PROOFS.length
    setActive(((index % total) + total) % total)
    restartAutoplay()
  }

  return (
    <section className="section wpp">
      <div className="container">
        <div className="section-head reveal">
          <h2>Veja quem já testou os 100 Bolos Sorvetes Artesanais™ 👇</h2>
        </div>
        <div className="carousel reveal-scale">
          <div className="carousel-track" style={{ transform: `translateX(-${active * 100}%)` }}>
            {PROOFS.map((proof) => (
              <div key={proof.name} className="slide">
                <div className="wa-card">
                  <div className="wa-header">
                    <span className="wa-avatar" aria-hidden="true">
                      {proof.initials}
                    </span>
                    <div className="wa-meta">
                      <strong>{proof.name}</strong>
                      <span>{proof.status}</span>
                    </div>
                  </div>
                  <div className="wa-body">
                    <div className="wa-bubble">
                      <img className="wa-photo" src={proof.photo} alt={proof.photoAlt} loading="eager" />
                      <div>{proof.message}</div>
                      <span className="wa-time">{proof.time}</span>
                    </div>
                    <div className="wa-bubble wa-reply">
                      <div>{proof.reply}</div>
                      <span className="wa-time">{`${proof.replyTime} ✓✓`}</span>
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
            onClick={() => goTo(active - 1)}
          >
            ‹
          </button>
          <button type="button" className="car-arrow next" aria-label="Próximo depoimento" onClick={() => goTo(active + 1)}>
            ›
          </button>
          <div className="car-dots">
            {PROOFS.map((proof, index) => (
              <button
                key={proof.name}
                type="button"
                aria-label={`Item ${index + 1}`}
                className={index === active ? "active" : ""}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
