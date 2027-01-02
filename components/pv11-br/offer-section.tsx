import type { MouseEvent as ReactMouseEvent } from "react"
import { PLANS } from "./data"

type OfferSectionProps = {
  validityDate: string
  onCheckoutClick: (url: string, event: ReactMouseEvent<HTMLAnchorElement>) => void
}

export function OfferSection({ validityDate, onCheckoutClick }: OfferSectionProps) {
  return (
    <section className="section offer" id="oferta">
      <div className="container">
        <div className="plans-head reveal">
          <h2>Escolha o seu plano — Edição Verão 2027</h2>
          <p>
            Acesso digital imediato pelo celular, tablet ou computador com garantia de 7 dias.
          </p>
        </div>
        <div className="plans-grid stagger">
          {PLANS.map((plan) => (
            <div key={plan.id} className={`oferta-card${plan.featured ? " featured" : ""}`}>
              {plan.badge && <div className="plan-badge">{plan.badge}</div>}
              <span className="plan-eyebrow">{plan.eyebrow}</span>
              <h3>{plan.name}</h3>
              <p className="plan-subtitle">{plan.subtitle}</p>
              <img
                className="oferta-mockup"
                src={plan.image}
                alt={plan.imageAlt}
                loading="eager"
              />
              <ul className="plan-list">
                {plan.items.map((item) => (
                  <li key={item}>
                    <span className="vs-ck" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="plan-footer">
                <hr className="oferta-divider" />
                <div className="oferta-de">Por apenas</div>
                <div className="oferta-price">{plan.price}</div>
                <div className="oferta-avista">{plan.priceNote}</div>
                <a
                  href={plan.checkoutUrl}
                  rel="noopener"
                  className={plan.featured ? "btn btn-ambar btn-pulse" : "btn btn-green btn-pulse-green"}
                  onClick={(event) => onCheckoutClick(plan.checkoutUrl, event)}
                >
                  {plan.ctaLabel}
                </a>
                <div className="oferta-validade">
                  PROMOÇÃO VÁLIDA ATÉ <span>{validityDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="oferta-email">📧 RECEBA SEU ACESSO NO E-MAIL</div>
      </div>
    </section>
  )
}
