export function BenefitsSection() {
  return (
    <section className="section beneficios">
      <div className="container">
        <h2 className="reveal">
          Principais <span className="hl-amber">Benefícios</span> da Edição Verão 2027:
        </h2>
        <div className="ben-grid stagger">
          <div className="ben">
            <div className="ben-badge" aria-hidden="true">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="#ffd200"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 4v24M4 16h24M8 8l16 16M24 8 8 24" />
              </svg>
            </div>
            <div className="ben-title">
              Massa macia <span className="hl-amber">gelada</span>
            </div>
            <div className="ben-desc">
              Receitas pensadas para manter a leveza e cortar fatias limpas mesmo a −18 °C.
            </div>
          </div>
          <div className="ben">
            <div className="ben-badge" aria-hidden="true">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="#ffd200"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="6" y="7" width="20" height="19" rx="3" />
                <path d="M11 14h10M11 19h6" />
              </svg>
            </div>
            <div className="ben-title">Medidas em gramas e mL</div>
            <div className="ben-desc">
              Fichas visuais claras com rendimento estimado e dicas práticas em cada página.
            </div>
          </div>
          <div className="ben">
            <div className="ben-badge" aria-hidden="true">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="#ffd200"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="16" cy="12.5" r="6.5" />
                <path
                  d="M16 9.6l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z"
                  fill="#ffd200"
                  stroke="none"
                />
                <path d="M12.5 18.5 9.5 28l4-2.4 2 2.9 2-2.9 4 2.4-3-9.5" />
              </svg>
            </div>
            <div className="ben-title">Prontos para encantar e vender</div>
            <div className="ben-desc">
              Acompanha guias de precificação, embalagens, delivery e conservação no freezer.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
