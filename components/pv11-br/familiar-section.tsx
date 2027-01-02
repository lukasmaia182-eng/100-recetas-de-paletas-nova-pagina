export function FamiliarSection() {
  return (
    <section className="section familiar">
      <div className="container">
        <h2 className="reveal">Isso Te Parece Familiar?</h2>
        <div className="warn-ic reveal-scale" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg></div>
        <ul className="pains stagger">
          <li><span className="xr">✕</span>{" Bolo que endurece igual pedra no freezer"}</li>
          <li><span className="xr">✕</span>{" Sorvete com cristais de gelo e sem cremosidade"}</li>
          <li><span className="xr">✕</span>{" Receitas que derretem rápido ou esfarelam no corte"}</li>
        </ul>
        <img className="fryer-ic reveal-scale" src="/images/opt/pv9-prod-forma-caseira.webp" alt="Bolo sorvete artesanal caseiro com camadas firmes e cremosas" loading="eager" />
        <p className="close-txt reveal">Com a proporção certa em gramas e mL, seus bolos gelados ficam{" "}<strong>MACIOS, FIRMES E CREMOSOS</strong>{" direto do freezer para a mesa."}</p>
      </div>
    </section>
  )
}
