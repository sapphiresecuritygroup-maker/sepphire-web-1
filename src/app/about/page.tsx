import type { Metadata } from "next";
import { AboutCommitments } from "@/components/about/commitments";
import { AboutHero } from "@/components/about/page-hero";
import { AboutPullQuote } from "@/components/about/about-pull-quote";
import { AboutTransitionBand } from "@/components/about/transition-band";
import { CertificationsBlock } from "@/components/about/certifications-block";
import { EstablishedBlock } from "@/components/about/established-block";
import { StorySpread } from "@/components/about/story-spread";
import { FinalCta } from "@/components/shared/final-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { finalCta, hero } from "@/lib/about-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Akuvox Certified Security Installer in Connecticut",
  description:
    "Owner-led since 2016. Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Licensed, insured, Connecticut. The work behind the badge.",
  alternates: { canonical: "/about" },
};

/**
 * /about — E3 "Cinematic Engineering". The credentials page.
 *
 * Two-chapter rhythm. Dark engineering chapter: the credential-seal hero and
 * "01 The Story" founder credential plate. The transition band joins to the
 * light field chapter: the pull quote, the Akuvox certificate centerpiece,
 * the commitments, and the "Established" record rail. The page bookends on
 * the dark final CTA.
 *
 * E3 differentiation: /about does NOT introduce a new accent. It is the page
 * where Sapphire's credentials live, so it reinforces the shared gold =
 * certified system rather than seasoning with its own color.
 */
export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: "About Sapphire Security",
          description:
            "Owner-led since 2016. Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Licensed, insured, Connecticut.",
          path: "/about",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <StorySpread />

      <AboutTransitionBand />

      <AboutPullQuote />
      <CertificationsBlock />
      <AboutCommitments />
      <EstablishedBlock />

      <FinalCta
        eyebrow={finalCta.eyebrow}
        titleLead={finalCta.titleLead}
        titleGold={finalCta.titleGold}
        body={finalCta.body}
        phoneLine={`Connecticut wide · ${site.phone.display} · Owner-led since 2016`}
      />
    </>
  );
}
