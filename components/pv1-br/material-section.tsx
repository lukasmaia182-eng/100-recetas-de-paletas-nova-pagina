import { ScrollOfferButton } from "./scroll-offer-button"

export function MaterialSection() {
  return (
  <section className="section-padding overflow-x-clip bg-background" id="conteudo">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="absolute -inset-3 -z-0 rotate-3 rounded-[28px] bg-lime/45" aria-hidden="true" />
          <div className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-secondary shadow-[var(--shadow-product)]">
            <img src="/images/opt/pv1-mockup-guia-hero.webp" srcSet="/images/opt/pv1-mockup-guia-hero-480.webp 480w, /images/opt/pv1-mockup-guia-hero.webp 900w" sizes="(max-width: 639px) 92vw, 430px" width="900" height="900" alt="Mockup completo em livro digital, tablet e celular do guia 100 Picolés Recheados Lucrativos — Frozen Gourmet" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="block h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-1/2 flex w-max max-w-full -translate-x-1/2 items-center gap-2 rounded-full bg-technical px-5 py-3 font-display text-xs font-black uppercase tracking-wide text-primary-foreground shadow-[var(--shadow-cta)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles size-4" aria-hidden="true">
              <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
              <path d="M20 2v4" />
              <path d="M22 4h-4" />
              <circle cx="4" cy="20" r="2" />
            </svg>
            Acesso imediato
          </div>
        </div>
        <div>
          <p className="section-kicker text-technical">
            Seu guia completo
          </p>
          <h2 className="section-title text-forest">
            Tudo o que você vai receber
          </h2>
          <p className="section-copy mt-4">
            Um PDF digital organizado para você consultar na bancada pelo celular, no computador ou imprimir suas receitas preferidas.
          </p>
          <ul className="mt-6 space-y-3">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                100 fichas ilustradas de picolés recheados
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                10 módulos temáticos organizados por sabor
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                114 páginas planejadas em PDF A4 vertical
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                Ingredientes da base e do recheio em gramas e mL
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                Preparo ilustrado em cinco etapas com dica de textura
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-forest">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check size-3.5" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="font-body text-sm font-medium leading-relaxed text-foreground">
                Orientações de apresentação, rendimento e alergênicos
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker text-technical">
            Conteúdo para explorar
          </p>
          <h2 className="section-title text-forest">
            100 sabores organizados em 10 módulos
          </h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              🍫
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Clássicos e chocolates
            </p>
          </div>
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              🍓
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Frutas cremosas recheadas
            </p>
          </div>
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              🥭
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Sabores tropicais
            </p>
          </div>
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              🥛
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Leite em pó e cremes
            </p>
          </div>
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              🍪
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Biscoitos e sobremesas
            </p>
          </div>
          <div className="rounded-xl border border-border bg-paper p-4 text-center">
            <span className="text-2xl" aria-hidden="true">
              ✨
            </span>
            <p className="mt-2 font-display text-xs font-bold leading-snug text-forest">
              Linha gourmet premium
            </p>
          </div>
        </div>
        <ScrollOfferButton className="mx-auto mt-8 max-w-[480px]">Quero visualizar a oferta</ScrollOfferButton>
      </div>
    </div>
  </section>
  )
}
