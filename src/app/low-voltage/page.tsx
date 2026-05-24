import type { Metadata } from "next";
import { Fragment } from "react";
import { AnchorNav } from "@/components/low-voltage/anchor-nav";
import { GcDossier } from "@/components/low-voltage/gc-dossier";
import { PageHero } from "@/components/low-voltage/page-hero";
import { LowVoltageProofSection } from "@/components/low-voltage/proof-section";
import { ServiceSection } from "@/components/low-voltage/service-section";
import { LowVoltageTransitionBand } from "@/components/low-voltage/transition-band";
import { FinalCta } from "@/components/shared/final-cta";
import { InlineCta } from "@/components/shared/inline-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { MidPageCta } from "@/components/shared/mid-page-cta";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { anchorNav, finalCta, hero, services } from "@/lib/low-voltage-content";

export const metadata: Metadata = {
  title: "Low Voltage & Structured Cabling, Connecticut",
  description:
    "Structured cabling, network infrastructure, and AV integration for Connecticut builds. EIA/TIA-568 compliant, plenum-rated, inspection-ready pre-wire.",
  alternates: { canonical: "/low-voltage" },
  openGraph: {
    url: "/low-voltage",
    title: "Low Voltage & Structured Cabling, Connecticut",
    description:
      "Structured cabling, network infrastructure, and AV integration for Connecticut builds. EIA/TIA-568 compliant, plenum-rated, inspection-ready pre-wire.",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Low Voltage & Structured Cabling, Connecticut | Sapphire Security",
    description:
      "Structured cabling, network, and AV integration for Connecticut builds. EIA/TIA-568 compliant, inspection-ready.",
    images: ["/og-default.png"],
  },
};

/**
 * /low-voltage — E3 "Cinematic Engineering".
 *
 * Two-chapter rhythm. Dark engineering chapter: page hero, sticky anchor
 * sub-nav, three service stages (Structured Cabling, Network, AV Integration),
 * then the §6 Engineering Blueprint Dossier centerpiece (GC operations:
 * compliance standards + the Pre-Wire Timeline Gantt). The transition band
 * joins to the light field chapter (closeout proof tiles). The page bookends
 * on the dark final CTA.
 *
 * E3 differentiation from /security: the engineering accent is teal (#5EEAD4),
 * not gold; gold stays reserved for /security (Akuvox / certified). The §6
 * dossier uses a teal blueprint grid and a double hairline frame instead of a
 * bezel.
 */
export default function LowVoltagePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Low Voltage & Cabling",
          description:
            "Structured cabling, network infrastructure, and AV integration for Connecticut builds. EIA/TIA-568 compliant, plenum-rated, inspection-ready pre-wire.",
          path: "/low-voltage",
          serviceType: "Low voltage and structured cabling installation",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Low Voltage & Cabling", path: "/low-voltage" },
        ])}
      />
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        tagline={hero.tagline}
        lead={hero.lead}
        ctaLabel={hero.ctaLabel}
      />

      {/* The anchor strip is sticky only within this wrapper: once the three
          service stages and the dossier scroll past, the strip releases
          instead of riding over the light field and the final CTA. */}
      <div className="relative bg-ink">
        <AnchorNav items={[...anchorNav]} />
        {services.map((s, i) => (
          <Fragment key={s.id}>
            <ServiceSection data={s} reverse={i % 2 === 1} />
            {/* Mid-stack inline CTA after the 2nd service (Network) so
                contractors reading top-to-bottom get a way to act before
                hitting the dossier. */}
            {i === 1 ? (
              <InlineCta
                tone="dark"
                hook="Plans in hand? Let's price the pre-wire."
              />
            ) : null}
          </Fragment>
        ))}
        <GcDossier />
      </div>

      <MidPageCta
        eyebrow="Pre-wire quote"
        titleLead="Price it from"
        titleGold="the drawings."
        body="Send us the plans. We will price the pre-wire and land the install on the GC's calendar."
        tone="dark"
      />

      <LowVoltageTransitionBand />

      <LowVoltageProofSection />

      <InlineCta
        tone="light"
        hook="On schedule. On the GC's calendar."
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
