import type { Metadata } from "next";
import { Fragment } from "react";
import { AnchorNav } from "@/components/security/anchor-nav";
import { SecurityBrandsSection } from "@/components/security/brands-section";
import { PageHero } from "@/components/security/page-hero";
import { ProofSection } from "@/components/security/proof-section";
import { ServiceSection } from "@/components/security/service-section";
import { SecurityTransitionBand } from "@/components/security/transition-band";
import { FinalCta } from "@/components/shared/final-cta";
import { InlineCta } from "@/components/shared/inline-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { MidPageCta } from "@/components/shared/mid-page-cta";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import {
  anchorNav,
  finalCta,
  hero,
  services,
} from "@/lib/security-content";

export const metadata: Metadata = {
  title: "Security Cameras, Intercoms & Access Control",
  description:
    "Akuvox certified installer of 4K surveillance, smart intercoms, intrusion detection, and access control across Connecticut. Cert #AKV-SC-98765, October 2024.",
  alternates: { canonical: "/security" },
  openGraph: {
    url: "/security",
    title: "Security Cameras, Intercoms & Access Control",
    description:
      "Akuvox certified installer of 4K surveillance, smart intercoms, intrusion detection, and access control across Connecticut.",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Cameras, Intercoms & Access Control | Sapphire Security",
    description:
      "Akuvox certified installer of 4K surveillance, smart intercoms, intrusion detection, and access control across Connecticut.",
    images: ["/og-default.png"],
  },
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
      <JsonLd
        data={serviceSchema({
          name: "Security & Surveillance",
          description:
            "Installation of 4K security cameras, smart intercoms, intrusion detection, and access control across Connecticut.",
          path: "/security",
          serviceType: "Security camera and surveillance installation",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Security & Surveillance", path: "/security" },
        ])}
      />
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
          <Fragment key={s.id}>
            <ServiceSection data={s} reverse={i % 2 === 1} />
            {/* Mid-stack inline CTA after the 2nd service (Intercoms) to
                give the reader a way to act before scrolling through the
                back half of the service stack. */}
            {i === 1 ? (
              <InlineCta
                tone="dark"
                hook="Halfway in. Got questions about your property?"
              />
            ) : null}
          </Fragment>
        ))}
      </div>

      <MidPageCta
        eyebrow="Free site walkthrough"
        titleLead="Walk the property"
        titleGold="with us."
        body="One visit, fixed quote. No subscription, no junior salesperson."
        tone="dark"
      />

      <SecurityTransitionBand />

      <SecurityBrandsSection />
      <ProofSection />

      <InlineCta
        tone="light"
        hook="Same install, your property."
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
