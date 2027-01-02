"use client"

import { useEffect, useState } from "react"

const SLOTS_START = 32
const SLOTS_MIN = 5
const SLOTS_TICK_MS = 20_000

const FAQS = [
  {
    question: "Preciso de sorveteira profissional para fazer as receitas?",
    answer:
      "Não. Todas as 100 receitas foram desenvolvidas para preparo caseiro com batedeira comum ou fouet e congelamento no freezer doméstico.",
  },
  {
    question: "O bolo não fica duro demais ou cheio de cristais de gelo?",
    answer:
      "As fichas trazem as proporções exatas em gramas e mL, além da temperatura ideal de armazenamento (−18 °C) e do tempo de descanso para obter massa macia e corte limpo.",
  },
  {
    question: "Sou iniciante na confeitaria, consigo acompanhar?",
    answer:
      "Sim. Cada receita tem ficha visual organizada por massa, sorvete, recheio e cobertura, com passo a passo numerado e ilustrado do início ao fim.",
  },
  {
    question: "Como recebo meu acesso após a compra?",
    answer:
      "O acesso é 100% digital. Assim que o pagamento é confirmado, você recebe as instruções no seu e-mail para acessar pelo celular, tablet ou computador.",
  },
  {
    question: "Posso imprimir as fichas em casa?",
    answer:
      "Sim. Além do acesso digital, o material inclui versão diagramada em PDF pronto para imprimir em folha A4 e consultar na bancada.",
  },
  {
    question: "Posso usar as receitas para fazer e vender?",
    answer:
      "Sim! Você recebe o Kit de Precificação e o Guia de Embalagens para ajudar a calcular custos e apresentar seus bolos com cuidado. Os resultados dependem da dedicação e do mercado de cada região.",
  },
  {
    question: "Quanto tempo os bolos sorvetes duram no freezer?",
    answer:
      "O Manual de Conservação e Corte Perfeito™ detalha prazos sugeridos, vedação correta, transporte gelado e cuidados para manter sabor e textura.",
  },
  {
    question: "Como funciona a garantia de 7 dias?",
    answer:
      "Você tem 7 dias corridos após a compra para explorar todo o material. Se não ficar satisfeito, basta solicitar o reembolso dentro do prazo.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [slots, setSlots] = useState(SLOTS_START)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlots((value) => (value > SLOTS_MIN ? value - 1 : value))
    }, SLOTS_TICK_MS)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="section faq">
      <div className="container">
        <h2 className="reveal">Dúvidas Frequentes</h2>
        <div className="faq-wrap stagger">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className={`faq-item${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  {faq.question}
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
                  <div>{faq.answer}</div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="faq-cta reveal">
          <a href="#oferta" className="btn btn-green btn-pulse-green">
            Quero minhas 100 receitas agora →
          </a>
          <div className="vagas">
            <span className="vagas-inner">
              Últimas <b>{slots}</b> vagas com desconto
            </span>
          </div>
        </div>
        <div className="site-footer">
          <p>© 2027 100 Bolos Sorvetes Artesanais™. Todos os direitos reservados.</p>
          <p className="footer-disclaimer">
            As imagens, fichas e relatos exibidos nesta página têm caráter ilustrativo. Os resultados variam
            conforme preparo, ingredientes, conservação e dedicação de cada pessoa.
          </p>
        </div>
      </div>
    </section>
  )
}
