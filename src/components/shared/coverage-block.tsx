import { Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  Section,
} from "@/components/primitives";
import { site, telHref } from "@/lib/site";

/**
 * Shared coverage block. Center-stacked editorial pattern: eyebrow, title,
 * gold hairline, subtext, Call CTA, then a 2-column CT county list as a
 * "the whole state, by name" confirmation.
 *
 * Consumed by home's Coverage section (06 — Coverage) and /contact's
 * coverage section (03 — Coverage). Copy is fully parameterized.
 */
interface CoverageBlockProps {
  eyebrow: string;
  title: string;
  subtext: string;
  ctaLabel: string;
  counties: readonly string[];
  bg?: "white" | "paper";
}

export function CoverageBlock({
  eyebrow,
  title,
  subtext,
  ctaLabel,
  counties,
  bg = "paper",
}: CoverageBlockProps) {
  return (
    <Section bg={bg}>
      <Container>
        <Reveal>
          <div className="mx-auto max-w-prose text-center">
            <Hairline tone="fog" width="short" className="mx-auto mb-12" />
            <Eyebrow tone="mist">{eyebrow}</Eyebrow>
            <h2 className="mt-6 text-h2-m md:text-h2 text-ink text-balance">
              {title}
            </h2>
            <Hairline tone="gold" className="mx-auto mt-8" />
            <p className="mt-8 text-body-lg text-slate">{subtext}</p>
            <ButtonLink
              href={telHref}
              size="lg"
              className="mt-12 tabular-nums"
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              {ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-24 max-w-2xl border-t border-fog pt-12">
            <p className="text-center text-micro uppercase tracking-eyebrow text-mist">
              Connecticut counties
            </p>
            <ul className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-x-12 gap-y-6 text-left">
              {counties.map((county) => (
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
