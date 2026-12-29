export function BenefitsSection() {
  return (
    <>
      <section className="section-padding bg-paper">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker text-technical">{"Menos erro, mais cremosidade"}</p>
            <h2 className="section-title text-forest">{"Por que este guia é tão valioso?"}</h2>
            <p className="section-copy mt-4">{"Porque você visualiza a estrutura de cada camada, o ponto do sorvete e a cobertura antes mesmo de ligar o forno."}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"🍰"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"1"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Massa que não endurece"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Bases equilibradas que continuam macias e fofinhas mesmo depois de horas no freezer."}</p>
            </article>
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"🍦"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"2"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Sorvete cremoso sem máquina"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Combinações práticas batidas em casa, com textura aveludada e menos cristais de gelo."}</p>
            </article>
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"⚖️"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"3"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Medidas em gramas e mL"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Ingredientes separados entre massa, sorvete, recheio e cobertura com rendimento claro."}</p>
            </article>
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"🪜"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"4"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Preparo em 6 passos"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Etapas numeradas e ilustradas do forno até a montagem, congelamento e cobertura final."}</p>
            </article>
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"✨"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"5"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Sabores que vendem pelo olhar"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Do Dubai de Pistache viral até clássicos como Morango com Ninho e Chocolate Trufado."}</p>
            </article>
            <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden="true">{"📱"}</span>
                <span className="font-display text-xs font-black text-forest/25">
                  {"0"}
                  {"6"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-extrabold text-forest">{"Consulta prática em PDF"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{"Abra no celular na bancada da cozinha ou imprima suas fichas favoritas em formato A4."}</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
