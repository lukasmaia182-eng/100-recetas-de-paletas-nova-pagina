import type { MouseEvent as ReactMouseEvent } from "react"
import { BONUSES } from "./data"

export function BonusesSection({
  onOfferClick,
}: {
  onOfferClick: (event: ReactMouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <section className="section leque">
      <div className="container">
        <h2 className="reveal">
          🎁 Bônus que você leva <span className="hl-amber">ainda hoje</span>
        </h2>
        <p className="leque-sub reveal">
          Recheios crocantes, coberturas, precificação, embalagens e corte perfeito: 5 guias
          exclusivos inclusos gratuitamente no seu acesso.
        </p>
        <div className="leque-grid stagger">
          {BONUSES.map((bonus) => (
            <div key={bonus.name} className="lcard">
              <div className="limg">
                <img src={bonus.image} alt={bonus.name} loading="eager" />
              </div>
              <div className="lbody">
                <span className="lname">{bonus.name}</span>
                <span className="lprice">
                  <s>De {bonus.fromPrice}</s> por <b>GRÁTIS</b>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="leque-cta reveal">
          <a href="#oferta" onClick={onOfferClick} className="btn btn-green btn-pulse-green">
            Quero tudo isso agora →
          </a>
        </div>
      </div>
    </section>
  )
}
