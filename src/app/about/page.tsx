import type { Metadata } from "next";
import { AboutCommitments } from "@/components/about/commitments";
import { AboutHero } from "@/components/about/page-hero";
import { AboutPullQuote } from "@/components/about/about-pull-quote";
import { AboutTransitionBand } from "@/components/about/transition-band";
import { CertificationsBlock } from "@/components/about/certifications-block";
import { EstablishedBlock } from "@/components/about/established-block";
import { StorySpread } from "@/components/about/story-spread";
import { FinalCta } from "@/components/shared/final-cta";
import { InlineCta } from "@/components/shared/inline-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { MidPageCta } from "@/components/shared/mid-page-cta";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { finalCta, hero } from "@/lib/about-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About: Akuvox Certified, Partner-Led, Connecticut",
  description:
    "Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Ten years in the trade. Sol Cohen and Yonatan Kadosh bring Sapphire to Connecticut.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    title: "About: Akuvox Certified, Partner-Led, Connecticut",
    description:
      "Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Sol Cohen and Yonatan Kadosh, partners, bringing Sapphire to Connecticut.",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sapphire Security | Partner-led, Akuvox certified",
    description:
      "Cert # AKV-SC-98765, Akuvox October 2024. Ten years in the trade. Sol Cohen and Yonatan Kadosh bringing Sapphire to Connecticut.",
    images: ["/og-default.png"],
  },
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
            "Akuvox Certified Installer (Cert # AKV-SC-98765, October 2024). Ten years in the trade. Sol Cohen and Yonatan Kadosh, partners, bringing Sapphire to Connecticut.",
          path: "/about",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        primaryCtaLabel="Talk to a principal"
        secondaryCtaLabel="Or text us"
      />

      <StorySpread />

      <InlineCta
        tone="dark"
        hook="Talk to Sol or Yonatan directly."
      />

      <AboutTransitionBand />

      <AboutPullQuote />
      <CertificationsBlock />

      <MidPageCta
        eyebrow="Verify and call"
        titleLead="See the credential."
        titleGold="Then call to talk."
        body="Cert # AKV-SC-98765. Akuvox October 2024. Sapphire Security Corp, est. NY 2016."
        tone="light"
      />

      <AboutCommitments />
      <EstablishedBlock />

      <InlineCta
        tone="light"
        hook="Ten years of work. Now in Connecticut."
      />

      <FinalCta
        eyebrow={finalCta.eyebrow}
        titleLead={finalCta.titleLead}
        titleGold={finalCta.titleGold}
        body={finalCta.body}
        phoneLine={`Connecticut wide · ${site.phone.display} · Partner-led`}
      />
    </>
  );
}
