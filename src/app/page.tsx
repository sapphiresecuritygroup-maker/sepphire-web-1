import { AudiencesSection } from "@/components/home/audiences-section";
import { BrandsSection } from "@/components/home/brands-section";
import { CounterSection } from "@/components/home/counter-section";
import { CoverageSection } from "@/components/home/coverage-section";
import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { SystemSection } from "@/components/home/system-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TransitionBand } from "@/components/home/transition-band";
import { WhySapphireSection } from "@/components/home/why-sapphire-section";
import { FinalCta } from "@/components/shared/final-cta";
import { InlineCta } from "@/components/shared/inline-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { MidPageCta } from "@/components/shared/mid-page-cta";
import { finalCta } from "@/lib/home-content";
import { webPageSchema } from "@/lib/schema";

/**
 * Home page — E3 "Cinematic Engineering".
 * Two chapters: dark engineering (hero → brands) → transition band →
 * light field (coverage → testimonials) → dark final-CTA bookend.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: "Sapphire Security",
          description:
            "Akuvox certified installer of security cameras, smart intercoms, and structured cabling, serving all of Connecticut.",
          path: "/",
        })}
      />
      <Hero />
      <SystemSection />
      <CounterSection />
      <InlineCta
        tone="dark"
        hook="Ten years in the trade. Now serving Connecticut."
      />
      <ServicesSection />
      <MidPageCta
        eyebrow="Not sure which you need?"
        titleLead="Walk it through with us in"
        titleGold="five minutes."
        body="Call Sol or Yonatan directly. No funnel, no sales rep, no ticket queue."
        tone="dark"
      />
      <BrandsSection />
      <TransitionBand />
      <CoverageSection />
      <AudiencesSection />
      <TestimonialsSection />
      <WhySapphireSection />
      <InlineCta
        tone="light"
        hook="That is how we work. Ready to start?"
      />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        titleLead={finalCta.titleLead}
        titleGold={finalCta.titleGold}
        body={finalCta.body}
        phoneLine={finalCta.phoneLine}
      />
    </>
  );
}
