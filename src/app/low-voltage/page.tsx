import type { Metadata } from "next";
import { WorkflowBlocks } from "@/components/low-voltage/workflow-blocks";
import { AnchorNav } from "@/components/security/anchor-nav";
import { PageHero } from "@/components/security/page-hero";
import { ServiceSection } from "@/components/security/service-section";
import { FeatureGrid } from "@/components/shared/feature-grid";
import { FinalCta } from "@/components/shared/final-cta";
import {
  anchorNav,
  finalCta,
  hero,
  services,
  standards,
} from "@/lib/low-voltage-content";

export const metadata: Metadata = {
  title: "Low Voltage & Cabling — Cat6, Fiber, Network Infrastructure for CT Contractors",
  description:
    "Structured cabling, network infrastructure, and AV integration for Connecticut builds. EIA/TIA-568 compliant, plenum-rated, inspection-ready pre-wire.",
};

export default function LowVoltagePage() {
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        tagline={hero.tagline}
        lead={hero.lead}
        ctaLabel={hero.ctaLabel}
      />
      <AnchorNav items={[...anchorNav]} />
      {services.map((s, i) => (
        <ServiceSection
          key={s.id}
          data={s}
          reverse={i % 2 === 1}
          bg={i % 2 === 0 ? "white" : "paper"}
        />
      ))}
      <FeatureGrid
        eyebrow="05 — Standards"
        title="Standards we install to."
        intro="The cable plant we hand off to your trim crew is built to commercial spec. Every install. No exceptions."
        items={standards.map((s) => ({
          number: s.number,
          title: s.title,
          body: s.body,
        }))}
        bg="paper"
      />
      <WorkflowBlocks />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        body={finalCta.body}
        phoneCaption="Connecticut wide · Trades schedule respected"
      />
    </>
  );
}
