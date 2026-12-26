
export function GuaranteeSection() {
  return (
  <section className="section-padding bg-background">
    <div className="mx-auto grid max-w-4xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[220px_minmax(0,1fr)]">
      <div className="guarantee-seal mx-auto flex size-44 flex-col items-center justify-center rounded-full text-center text-forest">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check size-9 text-technical" aria-hidden="true">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <span className="mt-1 font-display text-5xl font-black leading-none tabular-nums">
          30
        </span>
        <span className="font-display text-sm font-black uppercase tracking-[0.16em]">
          dias
        </span>
        <span className="mt-1 font-body text-[10px] font-bold uppercase tracking-wider">
          de garantia
        </span>
      </div>
      <div className="text-center md:text-left">
        <p className="section-kicker text-technical">
          Experimente com tranquilidade
        </p>
        <h2 className="section-title text-forest">
          30 dias para conhecer o material
        </h2>
        <p className="section-copy mt-4">
          Explore as receitas com calma. Se dentro de 30 dias você entender que o guia não é para você, basta solicitar o reembolso pelos canais informados na compra. Sem burocracia.
        </p>
      </div>
    </div>
  </section>
  )
}
