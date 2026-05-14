import { Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  Section,
} from "@/components/primitives";
import { coverage } from "@/lib/home-content";
import { site, telHref } from "@/lib/site";

/**
 * Coverage. Restrained center-stack: eyebrow, title, hairline, subtext, CTA.
 * Below the CTA, a 2-column editorial list of CT counties as a quiet
 * "the whole state, by name" confirmation. No SVG outline (a typographic
 * list lands more editorial than a generic shape clipart).
 */
export function Coverage() {
  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-prose text-center">
            <Hairline tone="fog" width="short" className="mx-auto mb-12" />
            <Eyebrow tone="mist">06 — Coverage</Eyebrow>
            <h2 className="mt-6 text-h2-m md:text-h2 text-ink text-balance">
              {coverage.title}
            </h2>
            <Hairline tone="gold" className="mx-auto mt-8" />
            <p className="mt-8 text-body-lg text-slate">{coverage.subtext}</p>
            <ButtonLink
              href={telHref}
              size="lg"
              className="mt-12 tabular-nums"
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              {coverage.ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-24 max-w-2xl border-t border-fog pt-12">
            <p className="text-center text-micro uppercase tracking-eyebrow text-mist">
              Connecticut counties
            </p>
            <ul className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-x-12 gap-y-6 text-left">
              {coverage.counties.map((county) => (
                <li
                  key={county}
                  className="text-h4-m md:text-h4 font-semibold text-ink tracking-tight"
                >
                  {county}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
