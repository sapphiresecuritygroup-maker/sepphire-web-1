import type { Metadata } from "next";
import { AnchorNav } from "@/components/security/anchor-nav";
import { SecurityBrandsSection } from "@/components/security/brands-section";
import { PageHero } from "@/components/security/page-hero";
import { ProofSection } from "@/components/security/proof-section";
import { ServiceSection } from "@/components/security/service-section";
import { SecurityTransitionBand } from "@/components/security/transition-band";
import { FinalCta } from "@/components/shared/final-cta";
import {
  anchorNav,
  finalCta,
  hero,
  services,
} from "@/lib/security-content";

export const metadata: Metadata = {
  title: "Security & Surveillance — Cameras, Intercoms, Access Control",
  description:
    "Akuvox certified installer of 4K surveillance, smart intercoms, intrusion detection, and access control across Connecticut. Cert #AKV-SC-98765, October 2024.",
};

/**
 * /security — E3 "Cinematic Engineering".
 *
 * Two chapters. Dark engineering chapter: page hero, sticky anchor sub-nav,
 * four service stages (Surveillance, Intercoms-featured, Intrusion, Access).
 * Transition band joins to the light field chapter: brands grid + proof
 * tiles. The page bookends on the dark final CTA.
 */
export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        tagline={hero.tagline}
        lead={hero.lead}
        ctaLabel={hero.ctaLabel}
      />

      {/* The anchor strip is sticky only within this wrapper: once the four
          service stages scroll past, the strip releases instead of riding
          over the light field and the final CTA. */}
      <div className="relative bg-ink">
        <AnchorNav items={[...anchorNav]} />
        {services.map((s, i) => (
          <ServiceSection key={s.id} data={s} reverse={i % 2 === 1} />
        ))}
      </div>

      <SecurityTransitionBand />

      <SecurityBrandsSection />
      <ProofSection />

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
