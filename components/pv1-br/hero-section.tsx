import { ScrollOfferButton } from "./scroll-offer-button"

export function HeroSection() {
  return (
  <section className="hero-section relative isolate flex min-h-svh flex-col overflow-hidden bg-forest text-primary-foreground">
    <div className="technical-grid absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
    <div className="hero-glow absolute -right-24 top-24 -z-10 size-80 rounded-full" aria-hidden="true" />
    <span className="hero-watermark absolute -bottom-16 -right-4 -z-10 font-display text-[13rem] font-black leading-none" aria-hidden="true">
      100
    </span>
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8 sm:py-4">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 64 64" className="size-8 shrink-0 text-lime sm:size-10" role="img" aria-label="Picolés Recheados Lucrativos">
          <rect width="64" height="64" rx="16" fill="currentColor" opacity="0.16" />
          <rect x="28" y="42" width="8" height="14" rx="4" fill="currentColor" opacity="0.9" />
          <rect x="19" y="10" width="26" height="36" rx="13" fill="currentColor" />
          <rect x="25" y="16" width="14" height="24" rx="7" fill="var(--technical)" />
        </svg>
        <div>
          <p className="font-display text-[11px] font-black uppercase leading-tight tracking-wide sm:text-xs">
            Picolés Lucrativos
          </p>
          <p className="font-body text-[8px] uppercase tracking-[0.16em] text-primary-foreground/75 sm:mt-0.5 sm:text-[9px]">
            Frozen Gourmet
          </p>
        </div>
      </div>
      <span className="rounded-full border border-lime/45 bg-primary-foreground/10 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-lime sm:px-3 sm:py-1.5 sm:text-[10px]">
        Edição 2027
      </span>
    </header>
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-start px-4 pb-10 pt-2 text-center sm:px-8 sm:pb-12 sm:pt-4 lg:pt-3">
      <div className="hero-copy w-full">
        <p className="font-body text-[9.5px] font-bold uppercase leading-tight tracking-[0.14em] text-lime sm:text-[11px] sm:tracking-[0.18em]">
          Confeitaria Artesanal • Sobremesas • Renda Extra
        </p>
        <h1 className="mx-auto mt-1.5 max-w-4xl text-balance font-display text-[1.22rem] font-black uppercase leading-[1.06] tracking-[-0.03em] text-primary-foreground min-[390px]:text-[1.34rem] sm:mt-2.5 sm:text-[2.1rem] lg:text-[2.35rem] xl:text-[2.55rem]">
          {"100 receitas ilustradas de "}
          <span className="text-lime">
            picolés recheados lucrativos
          </span>
          {" para produzir e vender mesmo começando do zero!"}
        </h1>
      </div>
      <div className="mt-3 w-full sm:mt-5 lg:mt-4">
        <div className="hero-video relative mx-auto w-full max-w-[285px] min-[390px]:max-w-[320px] sm:max-w-[400px] lg:max-w-[420px] xl:max-w-[440px]" aria-label="Apresentação visual do guia 100 Receitas de Picolés Recheados Lucrativos">
          <div className="hero-glow pointer-events-none absolute inset-[8%] -z-10 rounded-full opacity-80" aria-hidden="true" />
          <div className="relative mx-auto aspect-[10/9.8] w-full select-none">
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] left-[3%] top-[3%] z-10 w-[29%] -rotate-[9deg] hover:-rotate-[5deg] hover:z-40">
              <img src="/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp" srcSet="/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e-480.webp 480w, /images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Banana com doce de leite" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] right-[3%] top-[3%] z-10 w-[29%] rotate-[9deg] hover:rotate-[5deg] hover:z-40">
              <img src="/images/opt/picol-de-framboesa-com-ganache-4-bf8195f0.webp" srcSet="/images/opt/picol-de-framboesa-com-ganache-4-bf8195f0-480.webp 480w, /images/opt/picol-de-framboesa-com-ganache-4-bf8195f0.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Framboesa com ganache" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] left-[2%] top-[31%] z-10 w-[29%] -rotate-[2deg] hover:rotate-0 hover:z-40">
              <img src="/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp" srcSet="/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911-480.webp 480w, /images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Goiaba com creme de queijo" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] right-[2%] top-[31%] z-10 w-[29%] rotate-[2deg] hover:rotate-0 hover:z-40">
              <img src="/images/opt/picol-s-de-lim-o-com-ganache-branca-8-7597e333.webp" srcSet="/images/opt/picol-s-de-lim-o-com-ganache-branca-8-7597e333-480.webp 480w, /images/opt/picol-s-de-lim-o-com-ganache-branca-8-7597e333.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Limão com ganache branca" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] bottom-[3%] left-[9%] z-30 w-[27%] -rotate-[6deg] hover:-rotate-[2deg] hover:z-40">
              <img src="/images/opt/picol-s-de-uva-com-brigadeiro-branco-9-be16ec09.webp" srcSet="/images/opt/picol-s-de-uva-com-brigadeiro-branco-9-be16ec09-480.webp 480w, /images/opt/picol-s-de-uva-com-brigadeiro-branco-9-be16ec09.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Uva com brigadeiro branco" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] bottom-0 left-1/2 z-30 w-[28%] -translate-x-1/2 hover:z-40">
              <img src="/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp" srcSet="/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce-480.webp 480w, /images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Abacaxi com coco cremoso" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <figure className="group absolute m-0 origin-center overflow-hidden rounded-[4px] bg-white p-[2px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.58)] ring-1 ring-black/10 transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.03] sm:rounded-[5px] sm:p-[2.5px] bottom-[3%] right-[9%] z-30 w-[27%] rotate-[6deg] hover:rotate-[2deg] hover:z-40">
              <img src="/images/opt/picol-s-recheados-de-p-ssego-e-baunilha-10-172f9be3.webp" srcSet="/images/opt/picol-s-recheados-de-p-ssego-e-baunilha-10-172f9be3-480.webp 480w, /images/opt/picol-s-recheados-de-p-ssego-e-baunilha-10-172f9be3.webp 900w" sizes="(max-width: 639px) 105px, 135px" width="900" height="1272" alt="Receita ilustrada: Pêssego com creme de baunilha" loading="eager" fetchPriority="low" decoding="async" className="block aspect-[5/7] w-full rounded-[2px] bg-paper object-cover object-top" />
            </figure>
            <div className="group absolute left-1/2 top-[1%] z-20 w-[47%] -translate-x-1/2 overflow-hidden rounded-[4px] bg-[#004650] shadow-[0_24px_50px_-14px_rgba(0,0,0,0.75)] ring-1 ring-white/25 transition-transform duration-200 ease-out hover:-translate-y-1 sm:rounded-[6px]">
              <div className="relative">
                <img src="/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp" srcSet="/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677-480.webp 480w, /images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp 900w" sizes="(max-width: 639px) 160px, 210px" width="900" height="1272" alt="Receita 001: Chocolate com doce de leite do guia Picolés Recheados Lucrativos" loading="eager" fetchPriority="high" decoding="async" className="block aspect-[5/5.4] w-full bg-forest object-cover object-top" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/35 via-white/15 to-transparent sm:w-3" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-3 divide-x divide-primary-foreground/15 bg-[#003b44] px-1 py-1.5 text-center text-primary-foreground sm:px-2 sm:py-2">
                <div className="flex flex-col items-center gap-0.5 px-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ruler size-2.5 text-lime sm:size-3" aria-hidden="true">
                    <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
                    <path d="m14.5 12.5 2-2" />
                    <path d="m11.5 9.5 2-2" />
                    <path d="m8.5 6.5 2-2" />
                    <path d="m17.5 15.5 2-2" />
                  </svg>
                  <span className="font-body text-[6px] font-bold uppercase tracking-[0.04em] text-primary-foreground/90 min-[390px]:text-[6.5px] sm:text-[7.5px]">
                    Medidas
                  </span>
                </div>
                <div className="flex flex-col items-center gap-0.5 px-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-checks size-2.5 text-lime sm:size-3" aria-hidden="true">
                    <path d="M13 5h8" />
                    <path d="M13 12h8" />
                    <path d="M13 19h8" />
                    <path d="m3 17 2 2 4-4" />
                    <path d="m3 7 2 2 4-4" />
                  </svg>
                  <span className="font-body text-[6px] font-bold uppercase tracking-[0.04em] text-primary-foreground/90 min-[390px]:text-[6.5px] sm:text-[7.5px]">
                    Recheios
                  </span>
                </div>
                <div className="flex flex-col items-center gap-0.5 px-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers size-2.5 text-lime sm:size-3" aria-hidden="true">
                    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                  </svg>
                  <span className="font-body text-[6px] font-bold uppercase tracking-[0.04em] text-primary-foreground/90 min-[390px]:text-[6.5px] sm:text-[7.5px]">
                    Passo a passo
                  </span>
                </div>
              </div>
              <div className="h-6 bg-[#002f36] min-[390px]:h-7 sm:h-10" aria-hidden="true" />
            </div>
            <div className="absolute bottom-[-1%] right-[1%] z-40 flex size-[68px] flex-col items-center justify-center rounded-full border-[3px] border-lime bg-[#004650] text-center text-primary-foreground shadow-[0_14px_28px_-8px_rgba(0,0,0,0.68)] ring-2 ring-white/85 min-[390px]:size-[74px] sm:size-[94px]" aria-label="Mais de 100 receitas ilustradas em PDF">
              <span className="font-display text-[1.15rem] font-black leading-none tracking-tight text-primary-foreground tabular-nums min-[390px]:text-[1.25rem] sm:text-[1.6rem]">
                +100
              </span>
              <span className="mt-0.5 font-display text-[6px] font-extrabold uppercase leading-[1.12] tracking-[0.05em] text-lime min-[390px]:text-[6.5px] sm:text-[8px]">
                Receitas
                <br />
                Ilustradas
              </span>
              <span className="absolute -bottom-1 right-0.5 inline-flex items-center justify-center rounded-[3px] bg-technical px-1 py-0.5 font-display text-[7px] font-black uppercase leading-none tracking-wider text-white shadow-md ring-2 ring-white sm:-bottom-1.5 sm:px-1.5 sm:text-[9px]">
                PDF
              </span>
            </div>
          </div>
        </div>
      </div>
      <ScrollOfferButton className="mt-3.5 max-w-[340px] sm:mt-5 sm:max-w-md">Quero conhecer as 100 receitas</ScrollOfferButton>
      <p className="mt-2 flex items-center justify-center gap-1.5 font-body text-[11px] text-primary-foreground/80 sm:mt-3 sm:gap-2 sm:text-xs">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-monitor-smartphone size-3.5 shrink-0 text-lime sm:size-4" aria-hidden="true">
          <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
          <path d="M10 19v-3.96 3.15" />
          <path d="M7 19h5" />
          <rect width="6" height="10" x="16" y="12" rx="2" />
        </svg>
        Acesso imediato por celular, tablet ou computador
      </p>
      <div className="mt-6 h-1 w-20 bg-technical sm:mt-8 sm:w-24" aria-hidden="true" />
      <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-primary-foreground/85 sm:mt-5 sm:text-base lg:text-lg">
        Não venda apenas um picolé: venda uma sobremesa recheada no palito! Receitas ilustradas com ingredientes da base e do recheio, medidas em gramas e mL e montagem passo a passo.
      </p>
      <ul className="mt-5 grid w-full max-w-2xl gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-4">
        <li className="flex items-center justify-center gap-2 font-body text-xs font-medium text-primary-foreground/95">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[10px] font-black text-forest">
            01
          </span>
          Base cremosa
        </li>
        <li className="flex items-center justify-center gap-2 font-body text-xs font-medium text-primary-foreground/95">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[10px] font-black text-forest">
            02
          </span>
          Recheio irresistível
        </li>
        <li className="flex items-center justify-center gap-2 font-body text-xs font-medium text-primary-foreground/95">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[10px] font-black text-forest">
            03
          </span>
          Pronto para vender
        </li>
      </ul>
    </div>
    <div className="mx-auto hidden w-full max-w-6xl items-center justify-center gap-3 px-8 pb-5 font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground/55 lg:flex">
      <span className="h-px w-10 bg-primary-foreground/30" />
      Explore os sabores
      <span className="h-px w-10 bg-primary-foreground/30" />
    </div>
  </section>
  )
}
