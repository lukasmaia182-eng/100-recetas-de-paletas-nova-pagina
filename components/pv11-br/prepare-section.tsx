import type { MouseEvent as ReactMouseEvent } from "react"
import { RECIPE_CATEGORIES, type RecipeCategory } from "./data"
import { GiftIcon, HeartIcon, SnowflakeIcon, SparklesIcon, SunIcon } from "./icons"

function CategoryIcon({ name }: { name: RecipeCategory["icon"] }) {
  switch (name) {
    case "sparkles":
      return <SparklesIcon size={26} aria-hidden="true" />
    case "heart":
      return <HeartIcon size={26} aria-hidden="true" />
    case "sun":
      return <SunIcon size={26} aria-hidden="true" />
    case "gift":
      return <GiftIcon size={26} aria-hidden="true" />
  }
}

export function PrepareSection({
  onOfferClick,
}: {
  onOfferClick: (event: ReactMouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <section className="section preparar">
      <div className="container">
        <h2 className="reveal">🍧 O Que Você Vai Preparar:</h2>
        <p className="sub reveal">
          Da vitrine gourmet às festas em família — <strong>100 receitas completas</strong>
        </p>
        <div className="cat-list">
          {RECIPE_CATEGORIES.map((category) => (
            <div key={category.title} className="cat-card reveal-scale">
              <div className="cat-ic">
                <CategoryIcon name={category.icon} />
              </div>
              <h3 className="cat-title">{category.title}</h3>
              <div className="recipes">
                {category.recipes.map((recipe) => (
                  <div key={recipe.name} className="recipe">
                    <img className="r-img" src={recipe.image} alt={recipe.alt} loading="eager" />
                    <div className="r-body">
                      <div className="r-name">{recipe.name}</div>
                      <div className="r-meta">
                        <span>
                          <SnowflakeIcon size={11} aria-hidden="true" />
                          {recipe.temp}
                        </span>
                        <span>
                          <svg
                            viewBox="0 0 24 24"
                            width="11"
                            height="11"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z" />
                          </svg>
                          {recipe.yield}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="preparar-more reveal">
          <h3>E Muito Mais! 🎉</h3>
          <p>
            Essas são apenas 8 das <strong>100 receitas</strong> da Edição Verão 2027. Sabores
            nobres, frutados, trufados, crocantes e versões para pote individual.
          </p>
          <a href="#oferta" onClick={onOfferClick} className="btn btn-green btn-pulse-green">
            Ver todas as 100 receitas →
          </a>
        </div>
      </div>
    </section>
  )
}
