"use client"

import { useState, type MouseEvent as ReactMouseEvent } from "react"
import { FAQ_ITEMS } from "./data"

type FaqSectionProps = {
  remainingSpots: number
  onOfferClick: (event: ReactMouseEvent<HTMLAnchorElement>) => void
}

export function FaqSection({ remainingSpots, onOfferClick }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section faq">
      <div className="container">
        <h2 className="reveal">Dúvidas Frequentes</h2>
        <div className="faq-wrap stagger">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question} className={`faq-item${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  {item.question}
                  <span className="pm" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                <div className={`faq-a${isOpen ? " open" : ""}`}>
                  <div>{item.answer}</div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="faq-cta reveal">
          <a href="#oferta" onClick={onOfferClick} className="btn btn-green btn-pulse-green">
            Quero minhas 100 receitas agora →
          </a>
          <div className="vagas">
            <span className="vagas-inner">
              Últimas <b>{remainingSpots}</b> vagas com desconto
            </span>
          </div>
        </div>
        <div className="site-footer">
          <p>© 2027 100 Bolos Sorvetes Artesanais™. Todos os direitos reservados.</p>
          <p className="footer-disclaimer">
            As imagens, fichas e relatos exibidos nesta página têm caráter ilustrativo. Os
            resultados variam conforme preparo, ingredientes, conservação e dedicação de cada
            pessoa.
          </p>
        </div>
      </div>
    </section>
  )
}
