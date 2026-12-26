import { BookOpen } from "lucide-react"
import { ProductCarousel, RecipeCarousel } from "./carousel"
import { PRODUCT_CAROUSEL, RECIPE_CAROUSELS } from "./data"

export function RecipesSection() {
  return (
    <section className="section-padding overflow-x-clip bg-background" id="receitas">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker text-technical">Um sabor para cada cliente</p>
          <h2 className="section-title text-forest">O que você vai aprender a fazer</h2>
          <p className="section-copy mx-auto mt-4">
            Veja alguns dos modelos reais de receitas ilustradas que fazem parte da coleção. Cada ficha mostra foto em
            corte transversal, ingredientes separados, preparo em 5 passos e dica de textura.
          </p>
        </div>
        <div className="mt-10 min-w-0 overflow-hidden">
          <ProductCarousel
            items={PRODUCT_CAROUSEL}
            label="Estilos variados de picolés recheados prontos e embalagens para venda"
          />
        </div>
        <div className="mt-12 min-w-0 space-y-10 overflow-hidden lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
          {RECIPE_CAROUSELS.map((carousel) => (
            <RecipeCarousel key={carousel.label} label={carousel.label} direction={carousel.direction} items={carousel.items} />
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-[480px] items-center justify-center gap-3 rounded-xl bg-secondary p-3 text-center">
          <BookOpen className="size-5 shrink-0 text-forest" aria-hidden="true" />
          <p className="font-body text-xs font-medium leading-relaxed text-forest">
            Amostras reais das pranchas do guia. Cada sabor é apresentado em uma página individual A4.
          </p>
        </div>
      </div>
    </section>
  )
}
