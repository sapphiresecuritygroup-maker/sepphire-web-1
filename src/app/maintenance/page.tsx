import type { Metadata } from "next";
import { Fragment } from "react";
import { AnchorNav } from "@/components/maintenance/anchor-nav";
import { PageHero } from "@/components/maintenance/page-hero";
import { MaintenanceProofSection } from "@/components/maintenance/proof-section";
import { ServiceRecord } from "@/components/maintenance/service-record";
import { ServiceSection } from "@/components/maintenance/service-section";
import { MaintenanceTransitionBand } from "@/components/maintenance/transition-band";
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
} from "@/lib/maintenance-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security System Maintenance, Repair & Retrofit",
  description:
    "Repair, modernization, and preventative maintenance for security and low voltage systems. Including the ones somebody else installed.",
  alternates: { canonical: "/maintenance" },
  openGraph: {
    url: "/maintenance",
    title: "Security System Maintenance, Repair & Retrofit",
    description:
      "Repair, modernization, and preventative maintenance for security and low voltage systems. Including the ones somebody else installed.",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security System Maintenance, Repair & Retrofit | Sapphire Security",
    description:
      "Repair, modernization, and preventative maintenance. Including the systems somebody else installed and walked away from.",
    images: ["/og-default.png"],
  },
};

/**
 * /maintenance — E3 "Cinematic Engineering".
 *
 * Two-chapter rhythm. Dark engineering chapter: page hero, sticky anchor
 * sub-nav, three service stages (Repair, Retrofit, Maintenance Plans), then
 * the §6 Service Record centerpiece (the orphaned-system takeover). The
 * transition band joins to the light field chapter (service proof tiles).
 * The page bookends on the dark final CTA.
 *
 * E3 differentiation: the page chrome (hero, anchor nav, hero CTA) uses
 * standard E3 gold like the other pages' heroes. The §6 Service Record
 * section and the three service-section signature visuals use a NEW muted
 * amber accent (#C0964A) — warmer/oranger than /security's gold and distinct
 * from /low-voltage's teal. The §6 amber is reserved to that section and the
 * vizzes; it never appears in the page chrome.
 */
export default function MaintenancePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Maintenance & Support",
          description:
            "Repair, modernization, and preventative maintenance for security and low voltage systems, including systems installed by other companies.",
          path: "/maintenance",
          serviceType: "Security and low voltage system maintenance and repair",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Maintenance & Support", path: "/maintenance" },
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
          service stages and the §6 Service Record scroll past, the strip
          releases instead of riding over the light field and the final CTA. */}
      <div className="relative bg-ink">
        <AnchorNav items={[...anchorNav]} />
        {services.map((s, i) => (
          <Fragment key={s.id}>
            <ServiceSection data={s} reverse={i % 2 === 1} />
            {/* Mid-stack inline CTA after the 2nd service (Retrofit) to
                give the reader a way to act before the §6 Service Record. */}
            {i === 1 ? (
              <InlineCta
                tone="dark"
                hook="Inherited a system? We will assess it."
              />
            ) : null}
          </Fragment>
        ))}
        <ServiceRecord />
      </div>

      <MidPageCta
        eyebrow="System assessment"
        titleLead="Inherited a system?"
        titleGold="Let's see what you have."
        body="One visit, a clear writeup, a fixed quote. Then it runs, and it stays that way."
        tone="dark"
      />

      <MaintenanceTransitionBand />

      <MaintenanceProofSection />

      <InlineCta
        tone="light"
        hook="Make the system yours."
      />

      <FinalCta
        eyebrow={finalCta.eyebrow}
        titleLead={finalCta.titleLead}
        titleGold={finalCta.titleGold}
        body={finalCta.body}
        phoneLine={`Connecticut wide · ${site.phone.display} · We don't walk away`}
      />
    </>
  );
}
