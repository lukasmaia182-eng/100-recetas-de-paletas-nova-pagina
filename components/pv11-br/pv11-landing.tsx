import { AppDemoSection } from "./app-demo-section"
import { AuthoritySection } from "./authority-section"
import { BenefitsSection } from "./benefits-section"
import { BonusesSection } from "./bonuses-section"
import { CommunityProofSection } from "./community-proof-section"
import { FamiliarSection } from "./familiar-section"
import { FaqSection } from "./faq-section"
import { GuaranteeSection } from "./guarantee-section"
import { HeroShowcase } from "./hero-showcase"
import { OfferSection } from "./offer-section"
import { PrepareSection } from "./prepare-section"
import { ProofCarousel } from "./proof-carousel"
import { Pv11Effects } from "./pv11-effects"
import { Pv11Trackers } from "./pv11-trackers"
import { SocialProofToast } from "./social-proof-toast"
import { UrgencyBar } from "./urgency-bar"

export function Pv11Landing() {
  return (
    <div className="pv11-scope" lang="pt-BR">
      <div className="pv11-root">
        <UrgencyBar />
        <HeroShowcase />
        <ProofCarousel />
        <FamiliarSection />
        <AppDemoSection />
        <AuthoritySection />
        <PrepareSection />
        <BenefitsSection />
        <BonusesSection />
        <CommunityProofSection />
        <OfferSection />
        <GuaranteeSection />
        <FaqSection />
        <SocialProofToast />
      </div>
      <Pv11Effects />
      <Pv11Trackers />
    </div>
  )
}
