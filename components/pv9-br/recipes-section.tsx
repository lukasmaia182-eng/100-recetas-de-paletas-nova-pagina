import { BookOpen } from "lucide-react"
import { SHEET_SAMPLES_A, SHEET_SAMPLES_B } from "./data"
import { ProductCarousel } from "./product-carousel"
import { ProjectCarousel } from "./project-carousel"

export function RecipesSection() {
  return (
    <section className="section-padding overflow-x-clip bg-background" id="receitas">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker text-technical">Um sabor para cada ocasião</p>
          <h2 className="section-title text-forest">O que você vai aprender a fazer</h2>
          <p className="section-copy mx-auto mt-4">
            Veja alguns modelos reais de bolos sorvetes e fichas ilustradas que fazem parte da coleção. Cada página traz foto em corte, ingredientes separados por camada, preparo em 6 passos e dica de corte.
          </p>
        </div>
        <div className="mt-10 min-w-0 overflow-hidden">
          <ProductCarousel />
        </div>
        <div className="mt-12 min-w-0 space-y-10 overflow-hidden lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
          <ProjectCarousel
            items={SHEET_SAMPLES_A}
            direction="right"
            label="Receitas ilustradas de Bolo Sorvete Dubai de Pistache, Morango com Ninho e Chocolate com Doce de Leite"
          />
          <ProjectCarousel
            items={SHEET_SAMPLES_B}
            direction="left"
            label="Receitas ilustradas de Bolo Sorvete Maracujá Trufado, Red Velvet Framboesa e Limão com Suspiro"
          />
        </div>
        <div className="mx-auto mt-8 flex max-w-[500px] items-center justify-center gap-3 rounded-xl bg-secondary p-3 text-center">
          <BookOpen className="size-5 shrink-0 text-forest" aria-hidden="true" />
          <p className="font-body text-xs font-medium leading-relaxed text-forest">
            Amostras reais das pranchas do guia. Cada bolo sorvete é apresentado em uma página individual A4.
          </p>
        </div>
      </div>
    </section>
  )
}
