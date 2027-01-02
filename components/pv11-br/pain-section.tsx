import { IMAGES } from "./data"
import { TriangleAlertIcon } from "./icons"

export function PainSection() {
  return (
    <section className="section familiar">
      <div className="container">
        <h2 className="reveal">Isso Te Parece Familiar?</h2>
        <div className="warn-ic reveal-scale" aria-hidden="true">
          <TriangleAlertIcon size={46} />
        </div>
        <ul className="pains stagger">
          <li>
            <span className="xr">✕</span> Bolo que endurece igual pedra no freezer
          </li>
          <li>
            <span className="xr">✕</span> Sorvete com cristais de gelo e sem cremosidade
          </li>
          <li>
            <span className="xr">✕</span> Receitas que derretem rápido ou esfarelam no corte
          </li>
        </ul>
        <img
          className="fryer-ic reveal-scale"
          src={IMAGES.painSlice}
          alt="Bolo sorvete artesanal caseiro com camadas firmes e cremosas"
          loading="eager"
        />
        <p className="close-txt reveal">
          Com a proporção certa em gramas e mL, seus bolos gelados ficam{" "}
          <strong>MACIOS, FIRMES E CREMOSOS</strong> direto do freezer para a mesa.
        </p>
      </div>
    </section>
  )
}
