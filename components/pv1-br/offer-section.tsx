import { CHECKOUT_LINKS } from "./data"

export function OfferSection() {
  return (
  <section className="section-padding scroll-mt-4 bg-paper" id="oferta">
    <div className="mx-auto max-w-5xl px-4 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="section-kicker text-technical">
          Escolha o seu plano
        </p>
        <h2 className="section-title text-forest">
          Sua produção pode começar hoje
        </h2>
        <p className="section-copy mx-auto mt-4">
          Escolha entre o guia principal ou a coleção completa com os três materiais extras de recheios, coberturas e vendas.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch lg:gap-8">
        <article className="flex flex-col overflow-hidden rounded-[28px] border-2 border-border bg-card shadow-[var(--shadow-soft)]">
          <div className="bg-forest px-5 py-5 text-center text-primary-foreground">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-lime">
              1 PDF digital • Edição 2027
            </p>
            <h3 className="mt-2 font-display text-xl font-black uppercase leading-tight sm:text-2xl">
              Plano Básico
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm font-body text-xs text-primary-foreground/80">
              100 receitas ilustradas de picolés recheados
            </p>
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl bg-secondary shadow-sm ring-1 ring-black/5">
              <img src="/images/opt/pv1-plano-basico.webp" srcSet="/images/opt/pv1-plano-basico-480.webp 480w, /images/opt/pv1-plano-basico.webp 900w" sizes="(max-width: 639px) 90vw, 360px" width="900" height="900" alt="Mockup do Plano Básico com o livro Picolés Recheados Lucrativos e picolés artesanais" loading="lazy" decoding="async" className="block aspect-square w-full object-cover" />
            </div>
            <ul className="mt-6 flex-1 space-y-2.5">
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  100 fichas ilustradas de picolés recheados
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  10 módulos temáticos organizados por sabor
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  114 páginas planejadas em PDF A4 vertical
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  Ingredientes da base e do recheio em gramas e mL
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  Preparo ilustrado em cinco etapas com dica de textura
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  Orientações de apresentação, rendimento e alergênicos
                </span>
              </li>
            </ul>
            <div className="mt-7 border-t border-dashed border-border pt-6 text-center">
              <p className="font-body text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Pagamento único
              </p>
              <div className="mt-1 flex items-start justify-center text-forest">
                <span className="mt-2 font-display text-2xl font-black">
                  R$
                </span>
                <span className="font-display text-6xl font-black leading-none tracking-[-0.06em] tabular-nums sm:text-7xl">
                  10
                </span>
                <span className="mt-1 font-display text-3xl font-black tabular-nums">
                  ,00
                </span>
              </div>
              <p className="mt-2 font-body text-xs text-muted-foreground">
                Produto 100% digital • 114 páginas planejadas
              </p>
            </div>
            <a href={CHECKOUT_LINKS.basico} className="group mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-forest bg-card px-4 py-3.5 text-center font-display text-sm font-black uppercase leading-tight text-forest transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <span>
                Quero o Plano Básico
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center font-body text-xs text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check size-4 shrink-0 text-forest" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Garantia de 30 dias
            </p>
          </div>
        </article>
        <article className="relative flex flex-col overflow-hidden rounded-[28px] border-[3px] border-technical bg-card shadow-[var(--shadow-product)]">
          <div className="bg-technical px-4 py-2 text-center font-display text-[11px] font-black uppercase tracking-[0.14em] text-primary-foreground">
            Mais escolhido • Coleção completa
          </div>
          <div className="bg-forest px-5 py-5 text-center text-primary-foreground">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-lime">
              4 PDFs digitais • 232 páginas planejadas
            </p>
            <h3 className="mt-2 font-display text-xl font-black uppercase leading-tight sm:text-2xl">
              Plano Completo
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm font-body text-xs text-primary-foreground/85">
              Guia principal mais os 3 bônus exclusivos
            </p>
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl bg-secondary shadow-sm ring-1 ring-black/5">
              <img src="/images/opt/pv1-plano-completo.webp" srcSet="/images/opt/pv1-plano-completo-480.webp 480w, /images/opt/pv1-plano-completo.webp 900w" sizes="(max-width: 639px) 90vw, 360px" width="900" height="900" alt="Mockup do Plano Completo com confeiteira segurando a coleção de 4 livros Picolés Recheados Lucrativos" loading="lazy" decoding="async" className="block aspect-square w-full object-cover" />
            </div>
            <ul className="mt-6 flex-1 space-y-2.5">
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm font-bold leading-snug text-forest">
                  Tudo do Plano Básico (100 receitas ilustradas)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-technical" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  <strong>
                    Bônus 01:
                  </strong>
                  {" 50 Recheios Cremosos para Picolés™"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-technical" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  <strong>
                    Bônus 02:
                  </strong>
                  {" 30 Coberturas e Finalizações Gourmet™"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-technical" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  <strong>
                    Bônus 03:
                  </strong>
                  {" Kit de Precificação e Vendas de Picolés™"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  200 receitas, fichas e ferramentas em 21 módulos
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="font-body text-sm leading-snug text-foreground">
                  Acesso imediato pelo celular, tablet ou computador
                </span>
              </li>
            </ul>
            <div className="mt-7 border-t border-dashed border-border pt-6 text-center">
              <p className="font-body text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Pagamento único
              </p>
              <div className="mt-1 flex items-start justify-center text-forest">
                <span className="mt-2 font-display text-2xl font-black">
                  R$
                </span>
                <span className="font-display text-6xl font-black leading-none tracking-[-0.06em] tabular-nums sm:text-7xl">
                  29
                </span>
                <span className="mt-1 font-display text-3xl font-black tabular-nums">
                  ,90
                </span>
              </div>
              <p className="mt-2 font-body text-xs text-muted-foreground">
                Apenas R$ 19,90 a mais para levar os 3 bônus
              </p>
            </div>
            <a href={CHECKOUT_LINKS.completo} className="group mt-6 flex min-h-16 w-full items-center justify-center gap-3 rounded-xl bg-technical px-4 py-4 text-center font-display text-base font-black uppercase leading-tight text-primary-foreground shadow-[var(--shadow-cta)] transition-all hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <span>
                Quero o Plano Completo
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center font-body text-xs text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check size-4 shrink-0 text-forest" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Garantia de 30 dias
            </p>
          </div>
        </article>
      </div>
      <p className="mx-auto mt-6 max-w-lg text-center font-body text-sm leading-relaxed text-muted-foreground">
        Todos os arquivos são digitais em formato PDF A4 vertical, prontos para consultar no celular ou imprimir.
      </p>
    </div>
  </section>
  )
}
