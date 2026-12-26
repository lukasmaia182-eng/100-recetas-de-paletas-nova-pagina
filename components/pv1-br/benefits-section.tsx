
export function BenefitsSection() {
  return (
  <section className="section-padding bg-paper">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="max-w-2xl">
        <p className="section-kicker text-technical">
          Menos erro, mais qualidade
        </p>
        <h2 className="section-title text-forest">
          Por que este guia é tão valioso?
        </h2>
        <p className="section-copy mt-4">
          Porque você visualiza o ponto da base, do recheio e da montagem antes de ligar o liquidificador.
        </p>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              🧊
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              1
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Bases cremosas
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Proporções organizadas para textura macia e menos cristais de gelo.
          </p>
        </article>
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              🥄
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              2
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Recheios no ponto
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Combinações compatíveis com o congelamento e fáceis de aplicar.
          </p>
        </article>
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              ⚖️
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              3
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Medidas em gramas e mL
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Ingredientes separados entre base e recheio com rendimento claro.
          </p>
        </article>
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              🪜
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              4
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Preparo em 5 passos
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Etapas visuais ilustradas da forma até o congelamento final.
          </p>
        </article>
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              🍓
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              5
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Sabores que chamam atenção
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Dos clássicos cremosos até combinações tropicais e gourmet.
          </p>
        </article>
        <article className="benefit-card group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between">
            <span className="text-3xl" aria-hidden="true">
              📱
            </span>
            <span className="font-display text-xs font-black text-forest/25">
              0
              6
            </span>
          </div>
          <h3 className="mt-5 font-display text-base font-extrabold text-forest">
            Consulta prática em PDF
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
            Leia no celular na hora da produção ou imprima suas fichas favoritas.
          </p>
        </article>
      </div>
    </div>
  </section>
  )
}
