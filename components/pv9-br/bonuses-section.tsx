export function BonusesSection() {
  return (
    <>
      <section className="section-padding bg-background" id="bonus">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-kicker text-technical">{"Inclusos no Plano Completo"}</p>
            <h2 className="section-title text-forest">{"3 bônus exclusivos para elevar seus bolos sorvetes"}</h2>
            <p className="section-copy mx-auto mt-4">{"Além das 100 receitas ilustradas de bolos sorvetes artesanais, você leva três guias extras para criar recheios crocantes, coberturas de vitrine e organizar sua precificação."}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-lime/70 hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                <img src="/images/opt/pv9-bonus-recheios.webp" srcSet="/images/opt/pv9-bonus-recheios-480.webp 480w, /images/opt/pv9-bonus-recheios.webp 900w" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px" width="900" height="900" alt="Mockup 3D do bônus 50 Recheios e Crocantes Gelados com tigelas de pistache, doce de leite, kataifi e ganache" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-body text-xs font-medium text-muted-foreground">
                  <span className="font-display font-bold text-technical tabular-nums">
                    {"Bônus "}
                    {"01"}
                  </span>
                  <span className="mx-2 text-border" aria-hidden="true">{"·"}</span>
                  <span>{"54 páginas · PDF"}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-forest">{"50 Recheios e Crocantes Gelados™"}</h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{"Cremes de pistache, kataifi crocante, doce de leite, trufas e misturas especiais que mantêm a textura no freezer."}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 font-display text-xs font-bold text-forest">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check size-4 shrink-0 text-forest" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>{"Incluso no Plano Completo"}</span>
                </div>
              </div>
            </article>
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-lime/70 hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                <img src="/images/opt/pv9-bonus-coberturas.webp" srcSet="/images/opt/pv9-bonus-coberturas-480.webp 480w, /images/opt/pv9-bonus-coberturas.webp 900w" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px" width="900" height="900" alt="Mockup 3D do bônus 30 Coberturas e Caldas Artesanais com ganache brilhante, calda de framboesa e maracujá" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-body text-xs font-medium text-muted-foreground">
                  <span className="font-display font-bold text-technical tabular-nums">
                    {"Bônus "}
                    {"02"}
                  </span>
                  <span className="mx-2 text-border" aria-hidden="true">{"·"}</span>
                  <span>{"38 páginas · PDF"}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-forest">{"30 Coberturas e Caldas Artesanais™"}</h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{"Ganaches espelhadas, caldas de frutas vermelhas, maracujá brilhante e merengues para finalizar seus bolos com visual de vitrine."}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 font-display text-xs font-bold text-forest">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check size-4 shrink-0 text-forest" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>{"Incluso no Plano Completo"}</span>
                </div>
              </div>
            </article>
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-lime/70 hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                <img src="/images/opt/pv9-bonus-precificacao.webp" srcSet="/images/opt/pv9-bonus-precificacao-480.webp 480w, /images/opt/pv9-bonus-precificacao.webp 900w" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px" width="900" height="900" alt="Mockup 3D do bônus Kit de Precificação e Vendas com calculadora, caixa kraft e fatia de bolo sorvete" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-body text-xs font-medium text-muted-foreground">
                  <span className="font-display font-bold text-technical tabular-nums">
                    {"Bônus "}
                    {"03"}
                  </span>
                  <span className="mx-2 text-border" aria-hidden="true">{"·"}</span>
                  <span>{"26 páginas · PDF"}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-forest">{"Kit de Precificação e Vendas™"}</h3>
                <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">{"Fichas técnicas, cálculo de custos e lucro por fatia, planejamento de encomendas, modelos de cardápio e roteiros de WhatsApp."}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 font-display text-xs font-bold text-forest">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check size-4 shrink-0 text-forest" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>{"Incluso no Plano Completo"}</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
