import { RECIPE_CARDS } from "./data"

export function AppDemoSection() {
  return (
    <section className="section appdemo">
      <div className="container">
        <h2 className="reveal">💡 Cada receita em ficha visual passo a passo…</h2>
        <p className="ad-sub">
          São <span className="marca">100 fichas ilustradas e organizadas</span> com massa,
          sorvete, recheio, cobertura, rendimento e temperatura ideal — para abrir no celular, no
          computador ou imprimir em A4.
        </p>
      </div>
      <div className="ad-marquee">
        <div className="ad-track">
          {[0, 1].map((loop) =>
            RECIPE_CARDS.map((card) => (
              <div
                key={`${loop}-${card.src}`}
                className="ad-slide"
                aria-hidden={loop === 1}
              >
                <div className="ad-phone">
                  <img src={card.src} alt={loop === 0 ? card.alt : ""} loading="eager" />
                </div>
                <div className="ad-cap">
                  <b>{card.title}</b>
                  <span>{card.subtitle}</span>
                </div>
              </div>
            )),
          )}
        </div>
      </div>
      <div className="container">
        <div className="ad-access">
          <span className="ad-ac">
            <b>📱</b> No celular
          </span>
          <span className="ad-ac">
            <b>💻</b> No computador
          </span>
          <span className="ad-ac">
            <b>📄</b> PDF em A4
          </span>
          <span className="ad-ac">
            <b>⚖️</b> Medidas em g e mL
          </span>
        </div>
      </div>
    </section>
  )
}
