import { ReactNode } from "react";
import { Phone } from "lucide-react";
import { ButtonLink, Container, Eyebrow, Hairline, Reveal } from "@/components/primitives";
import { telHref } from "@/lib/site";

/**
 * Subordinate page hero. Shorter than the home hero (no full-viewport
 * dominance, no trust-badge row). Same Ink-on-white treatment.
 *
 * Background is a slot prop so the same component can later host a real
 * cinematic image with the DESIGN.md dark gradient overlay.
 */
interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  tagline?: string;
  lead?: ReactNode;
  /** Optional. When absent, the CTA row is omitted entirely (used by /about). */
  ctaLabel?: string;
  /** Background layer. Defaults to solid Ink. */
  background?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  tagline,
  lead,
  ctaLabel,
  background,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 z-0" aria-hidden>
        {background ?? <div className="absolute inset-0 bg-ink" />}
      </div>

      <Container className="relative z-10 flex min-h-[70vh] flex-col pt-24 pb-16 md:pt-32 md:pb-24">
        <Reveal>
          <Hairline tone="white" width="short" className="mb-12" />
          <Eyebrow tone="white">{eyebrow}</Eyebrow>
        </Reveal>

        <div className="flex flex-1 flex-col justify-center py-16 md:py-20">
          <Reveal delay={0.05}>
            <h1 className="max-w-prose text-display-m md:text-display text-white text-balance">
              {title}
            </h1>
          </Reveal>

          {tagline ? (
            <Reveal delay={0.08}>
              <p className="mt-8 font-serif italic text-h3-m md:text-h3 text-gold">
                {tagline}
              </p>
            </Reveal>
          ) : null}

          {lead ? (
            <Reveal delay={0.12}>
              <p className="mt-10 max-w-prose text-body-lg text-white/75">{lead}</p>
            </Reveal>
          ) : null}

          {ctaLabel ? (
            <Reveal delay={0.15}>
              <div className="mt-12">
                <ButtonLink
                  href={telHref}
                  surface="dark"
                  size="lg"
                  className="tabular-nums"
                >
                  <Phone className="h-4 w-4" strokeWidth={2} />
                  {ctaLabel}
                </ButtonLink>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
