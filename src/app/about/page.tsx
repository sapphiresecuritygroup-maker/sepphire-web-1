import type { Metadata } from "next";
import { AboutCommitments } from "@/components/about/commitments";
import { AboutPullQuote } from "@/components/about/about-pull-quote";
import { CertificationsBlock } from "@/components/about/certifications-block";
import { EstablishedBlock } from "@/components/about/established-block";
import { StorySpread } from "@/components/about/story-spread";
import { PageHero } from "@/components/security/page-hero";
import { FinalCta } from "@/components/shared/final-cta";
import { finalCta, hero } from "@/lib/about-content";

export const metadata: Metadata = {
  title: "About Sapphire Security — Akuvox Certified Installer in Connecticut",
  description:
    "Owner-led since 2016. Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Licensed, insured, Connecticut-only. The work behind the badge.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        // No ctaLabel: /about lets the page tell the story; CTA lives in FinalCta.
      />
      <StorySpread />
      <AboutPullQuote />
      <CertificationsBlock />
      <AboutCommitments />
      <EstablishedBlock />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        body={finalCta.body}
      />
    </>
  );
}
