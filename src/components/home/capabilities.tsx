import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { capabilities } from "@/lib/home-content";

/**
 * Advanced Technology — 4 features in a 2x2 grid.
 *
 * Each feature: oversized "01" number in Fog (very subtle, editorial),
 * title, 2-sentence description. No icons in colored circles. No boxes.
 *
 * This is the "magazine spread" layout the design recon called out.
 */
export function Capabilities() {
  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="04 — Capabilities"
            title="Technology that sees what others miss."
            intro="Modern sensor and optics tech turns last decade's blind spots into clear footage. The shortlist of what we put on the wall."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.06}>
              <article className="relative">
                <p
                  aria-hidden
                  className="text-[64px] md:text-[80px] font-semibold leading-none text-fog tabular-nums tracking-tight"
                >
                  {c.number}
                </p>
                <h3 className="mt-6 text-h4 text-ink">{c.title}</h3>
                <Hairline tone="fog" className="mt-6" />
                <p className="mt-6 max-w-prose text-body text-slate">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
