import type { Metadata } from "next";
import { ContactMethods } from "@/components/contact/contact-methods";
import { WhatToExpect } from "@/components/contact/what-to-expect";
import { PageHero } from "@/components/security/page-hero";
import { CoverageBlock } from "@/components/shared/coverage-block";
import { FinalCta } from "@/components/shared/final-cta";
import { coverage, finalCta, hero } from "@/lib/contact-content";

export const metadata: Metadata = {
  title: "Contact Sapphire Security — Connecticut Security & Low Voltage",
  description:
    "Free site assessment. Honest quote. A real person on the phone. Call (203) 667-1564, text the same number, or email sapphiresecuritygroup@gmail.com. 24/7 emergency response statewide.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        // No ctaLabel: the methods section below IS the CTA.
      />
      <ContactMethods />
      <CoverageBlock
        eyebrow={coverage.eyebrow}
        title={coverage.title}
        subtext={coverage.subtext}
        ctaLabel={coverage.ctaLabel}
        counties={coverage.counties}
        bg="white"
      />
      <WhatToExpect />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        body={finalCta.body}
      />
    </>
  );
}
