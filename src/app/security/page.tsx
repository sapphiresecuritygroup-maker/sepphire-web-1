import type { Metadata } from "next";
import { Capabilities } from "@/components/home/capabilities";
import { AnchorNav } from "@/components/security/anchor-nav";
import { PageHero } from "@/components/security/page-hero";
import { ServiceSection } from "@/components/security/service-section";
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
      <AnchorNav items={[...anchorNav]} />
      {services.map((s, i) => (
        <ServiceSection
          key={s.id}
          data={s}
          reverse={i % 2 === 1}
          bg={i % 2 === 0 ? "white" : "paper"}
        />
      ))}
      <Capabilities />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        body={finalCta.body}
      />
    </>
  );
}
