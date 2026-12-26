import { HeroSection } from "./hero-section"
import { RecipesSection } from "./recipes-section"
import { BenefitsSection } from "./benefits-section"
import { MaterialSection } from "./material-section"
import { IdealSection } from "./ideal-section"
import { BonusesSection } from "./bonuses-section"
import { ResultsSection } from "./results-section"
import { OfferSection } from "./offer-section"
import { GuaranteeSection } from "./guarantee-section"
import { FaqSection } from "./faq-section"
import { FooterSection } from "./footer"

export function Pv1Landing() {
  return (
    <main
      lang="pt-BR"
      className="pv1-offer-theme w-full max-w-full overflow-hidden bg-background font-body text-foreground"
    >
      <HeroSection />
      <RecipesSection />
      <BenefitsSection />
      <MaterialSection />
      <IdealSection />
      <BonusesSection />
      <ResultsSection />
      <OfferSection />
      <GuaranteeSection />
      <FaqSection />
      <FooterSection />
    </main>
  )
}
