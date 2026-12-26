
export function FooterSection() {
  return (
  <footer className="bg-forest px-5 py-10 text-primary-foreground sm:px-8">
    <div className="mx-auto max-w-4xl text-center">
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 64 64" className="size-9 text-lime" role="img" aria-label="Picolés Recheados Lucrativos">
          <rect width="64" height="64" rx="16" fill="currentColor" opacity="0.16" />
          <rect x="28" y="42" width="8" height="14" rx="4" fill="currentColor" opacity="0.9" />
          <rect x="19" y="10" width="26" height="36" rx="13" fill="currentColor" />
          <rect x="25" y="16" width="14" height="24" rx="7" fill="var(--technical)" />
        </svg>
        <p className="font-display text-sm font-black uppercase">
          Picolés Recheados Lucrativos
        </p>
      </div>
      <p className="mx-auto mt-5 max-w-2xl font-body text-xs leading-relaxed text-primary-foreground/65">
        Os resultados de produção e venda variam conforme os ingredientes, precificação, região e divulgação. As imagens das pranchas são ilustrativas. Siga as boas práticas de higiene e conservação de alimentos congelados.
      </p>
      <p className="mx-auto mt-4 max-w-2xl font-body text-[10px] leading-relaxed text-primary-foreground/50">
        Este site não faz parte do Facebook, Instagram ou Google e não é endossado por essas plataformas. Facebook, Instagram e Google são marcas de seus respectivos proprietários.
      </p>
      <div className="mx-auto mt-6 h-px max-w-md bg-primary-foreground/15" />
      <p className="mt-6 font-body text-xs text-primary-foreground/65">
        © 2027 Picolés Recheados Lucrativos. Todos os direitos reservados.
      </p>
      <p className="mt-2 font-body text-[10px] text-primary-foreground/50">
        O material é protegido por direitos autorais. A reprodução ou distribuição não autorizada é proibida.
      </p>
    </div>
  </footer>
  )
}
