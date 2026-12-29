export function IdealSection() {
  return (
    <>
      <section className="section-padding relative isolate bg-forest text-primary-foreground">
        <div className="technical-grid absolute inset-0 -z-10 opacity-20" aria-hidden="true"></div>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker text-lime">{"Da sua cozinha para as encomendas"}</p>
            <h2 className="section-title text-primary-foreground">{"Ideal para você que deseja..."}</h2>
            <p className="mt-4 font-body text-base leading-relaxed text-primary-foreground/80">{"Comece com o que você já tem em casa e monte um cardápio gelado irresistível e de alto valor."}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"🏠"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Produzir na sua cozinha"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Comece usando formas comuns de fundo removível e sua batedeira ou liquidificador."}</p>
            </article>
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"💎"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Vender fatias de alto valor"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Ofereça bolos sorvetes com camadas impecáveis que encantam logo no primeiro corte."}</p>
            </article>
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"📋"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Seguir fichas visuais"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Confira ingredientes, ordem de montagem e dica de conservação antes de começar."}</p>
            </article>
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"🎨"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Montar um cardápio desejado"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Tenha opções clássicas, frutadas e virais como o Bolo Sorvete Dubai de Pistache."}</p>
            </article>
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"🎉"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Atender festas e encomendas"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Venda bolos inteiros na caixa de acetato, kits degustação ou fatias individuais."}</p>
            </article>
            <article className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.08] p-5">
              <span className="text-3xl" aria-hidden="true">{"💰"}</span>
              <h3 className="mt-4 font-display text-base font-extrabold text-lime">{"Buscar renda no verão"}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-primary-foreground/80">{"Aproveite a alta procura por sobremesas geladas artesanais com produção organizada."}</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
