export function FooterSection() {
  return (
    <>
      <footer className="bg-forest px-5 py-10 text-primary-foreground sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-2">
            <svg viewBox="0 0 64 64" className="size-9 text-lime" role="img" aria-label="100 Bolos Sorvetes Artesanais">
              <rect width="64" height="64" rx="16" fill="currentColor" opacity="0.16" />
              <rect x="13" y="40" width="38" height="10" rx="3" fill="currentColor" />
              <rect x="13" y="29" width="38" height="8" rx="3" fill="var(--technical)" />
              <rect x="16" y="19" width="32" height="7" rx="3" fill="currentColor" />
              <path d="M16 20c3-5 11-5 16-5s13 0 16 5" fill="var(--technical)" opacity="0.9" />
              <circle cx="32" cy="13" r="3.5" fill="currentColor" />
            </svg>
            <p className="font-display text-sm font-black uppercase">{"100 Bolos Sorvetes Artesanais™"}</p>
          </div>
          <p className="mx-auto mt-5 max-w-2xl font-body text-xs leading-relaxed text-primary-foreground/65">{"Os resultados de produção e venda variam conforme os ingredientes, precificação, região e divulgação. As imagens das pranchas e relatos são ilustrativos. Siga as boas práticas de higiene e conservação de alimentos congelados."}</p>
          <p className="mx-auto mt-4 max-w-2xl font-body text-[10px] leading-relaxed text-primary-foreground/50">{"Este site não faz parte do Facebook, Instagram ou Google e não é endossado por essas plataformas. Facebook, Instagram e Google são marcas de seus respectivos proprietários."}</p>
          <div className="mx-auto mt-6 h-px max-w-md bg-primary-foreground/15"></div>
          <p className="mt-6 font-body text-xs text-primary-foreground/65">{"© 2027 100 Bolos Sorvetes Artesanais™. Todos os direitos reservados."}</p>
          <p className="mt-2 font-body text-[10px] text-primary-foreground/50">{"O material é protegido por direitos autorais. A reprodução ou distribuição não autorizada é proibida."}</p>
        </div>
      </footer>
    </>
  )
}
