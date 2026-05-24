import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/page-hero";
import { ContactMethods } from "@/components/contact/contact-methods";
import { ContactTransitionBand } from "@/components/contact/transition-band";
import { ServiceArea } from "@/components/contact/service-area";
import { WhatToExpect } from "@/components/contact/what-to-expect";
import { FinalCta } from "@/components/shared/final-cta";
import { InlineCta } from "@/components/shared/inline-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { finalCta, hero } from "@/lib/contact-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: Free Site Assessment & Honest Quote",
  description:
    "Free site assessment. Honest quote. A real person on the phone. Call (203) 667-1564, text the same number, or email sapphiresecuritygroup@gmail.com. 24/7 emergency response statewide.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact: Free Site Assessment & Honest Quote",
    description:
      "Free site assessment. Honest quote. A real person on the phone. Call or text (203) 667-1564. 24/7 emergency response statewide.",
    images: ["/og-default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Sapphire Security | (203) 667-1564",
    description:
      "Free site assessment. Honest quote. Call or text (203) 667-1564. 24/7 emergency response across Connecticut.",
    images: ["/og-default.png"],
  },
};

/**
 * /contact — E3 "Cinematic Engineering". The conversion page.
 *
 * Two-chapter rhythm. Dark engineering chapter: the CT signal-field hero and
 * "01 How to reach us" (the three direct channels + the availability
 * cluster). The transition band joins to the light field chapter: the
 * Service Area map and "What to Expect". The page bookends on the dark
 * final CTA.
 *
 * Accent discipline: /contact introduces NO new color identity. The page
 * backbone is neutral Ink/Paper; gold is used only as deliberate accents
 * (hero "solid." span, the 24/7 hours headline, channel hover, the map hub
 * pulse, the Call buttons, the final-CTA phone number).
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "ContactPage",
          name: "Contact Sapphire Security",
          description:
            "Free site assessment and honest quote. Call, text, or email Sapphire Security. 24/7 emergency response across Connecticut.",
          path: "/contact",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />

      <ContactMethods />

      <ContactTransitionBand />

      <ServiceArea />
      <WhatToExpect />

      <InlineCta tone="light" hook="Ready when you are." />

      <FinalCta
        eyebrow={finalCta.eyebrow}
        titleLead={finalCta.titleLead}
        titleGold={finalCta.titleGold}
        body={finalCta.body}
        phoneLine={`Connecticut wide · ${site.phone.display} · 24/7 response`}
      />
    </>
  );
}
