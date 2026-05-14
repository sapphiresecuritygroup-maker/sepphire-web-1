import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { testimonials } from "@/lib/home-content";

/**
 * Testimonials — editorial stack, not a carousel. Each quote breathes.
 *
 * Attribution pattern (per design feedback):
 *   NAME · LOCATION    (semibold Ink, small caps, locked together)
 *   role               (mist small caps, second line, quieter)
 *
 * Vertical padding bumped so each testimonial reads as its own moment.
 *
 * PLACEHOLDERS — replace at client handoff. Each quote in home-content.ts
 * is marked `// PLACEHOLDER`. Initials-only attribution (e.g. "MICHAEL R.")
 * keeps the editorial pattern intact when real names arrive.
 */
export function Testimonials() {
  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="07 — In their words"
            title="Real installs. Real Connecticut."
            intro="A short selection from the homeowners, contractors, and businesses Sapphire has wired across the state. Placeholders shown until real testimonials land at handoff."
          />
        </Reveal>

        <div className="mt-16 max-w-prose md:mt-24">
          {testimonials.map((t, i) => (
            <div key={i}>
              <Reveal>
                {/* // PLACEHOLDER — swap quote, name, role, location at handoff */}
                <figure className="py-20 md:py-24">
                  <blockquote>
                    <p className="text-h3-m md:text-[32px] md:leading-[1.3] font-serif italic text-ink text-balance">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-12">
                    <div className="flex flex-wrap items-baseline gap-x-3 text-[14px] font-semibold uppercase tracking-[0.16em] text-ink tabular-nums">
                      <span>{t.name}</span>
                      <span aria-hidden className="text-mist font-normal">
                        ·
                      </span>
                      <span className="text-mist font-medium">{t.location}</span>
                    </div>
                    <p className="mt-2 text-[12px] uppercase tracking-[0.18em] text-mist">
                      {t.role}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
              {i < testimonials.length - 1 ? (
                <Hairline tone="fog" width="full" />
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
