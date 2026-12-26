
export function ResultsSection() {
  return (
  <section className="section-padding border-t border-border bg-background" id="resultados">
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-kicker text-technical">
          Na prática
        </p>
        <h2 className="section-title text-forest">
          {"Veja o "}
          <span className="italic text-technical">
            resultado
          </span>
          {" de quem já colocou em prática"}
        </h2>
        <p className="section-copy mx-auto mt-3">
          Mensagens, fotos e registros compartilhados por quem preparou os picolés recheados artesanais.
        </p>
      </div>
      <div className="mt-10 w-full max-w-full">
        <div className="w-full overflow-hidden rounded-[22px] border border-border bg-white shadow-[0_24px_50px_-24px_rgba(0,56,65,0.28)]">
          <img src="/images/opt/prova-social-picoles-1794753580646-b579s7tj-39311097.webp" srcSet="/images/opt/prova-social-picoles-1794753580646-b579s7tj-39311097-480.webp 480w, /images/opt/prova-social-picoles-1794753580646-b579s7tj-39311097.webp 1200w" sizes="(max-width: 767px) 92vw, 1150px" width="1200" height="670" alt="Montagem com prints de Facebook, WhatsApp e Instagram Story mostrando picolés recheados artesanais" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="block h-auto w-full object-contain" />
        </div>
      </div>
    </div>
  </section>
  )
}
