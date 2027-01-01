import { HeroSection } from "./hero-section"
import { RecipesSection } from "./recipes-section"
import { BenefitsSection } from "./benefits-section"
import { GuideSection } from "./guide-section"
import { IdealSection } from "./ideal-section"
import { BonusesSection } from "./bonuses-section"
import { ResultsSection } from "./results-section"
import { OfferSection } from "./offer-section"
import { GuaranteeSection } from "./guarantee-section"
import { FaqSection } from "./faq-section"
import { FooterSection } from "./footer-section"

export function Pv9Landing() {
  return (
    <div className="pv1-scope">
      <main
        lang="pt-BR"
        className="pv1-offer-theme w-full max-w-full overflow-x-clip bg-background font-body text-foreground"
      >
        <HeroSection />
        <RecipesSection />
        <BenefitsSection />
        <GuideSection />
        <IdealSection />
        <BonusesSection />
        <ResultsSection />
        <OfferSection />
        <GuaranteeSection />
        <FaqSection />
        <FooterSection />
      </main>
    </div>
  )
}
