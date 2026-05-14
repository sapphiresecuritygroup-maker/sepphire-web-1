import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { established } from "@/lib/about-content";

/**
 * Section 06 of /about. Two paired credential blocks. Replaces the
 * sparse "timeline" pattern from prompts.md (only 2 verifiable dates,
 * a 2-point timeline reads thin). Reframed as "Established" credentials.
 *
 * Each fact: large Fog ordinal year, gold hairline, title in Ink, body
 * in Slate. Two columns desktop, stacked mobile.
 */
export function EstablishedBlock() {
  const { eyebrow, title, intro, facts } = established;

  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {facts.map((f, i) => (
            <Reveal key={f.year} delay={(i % 2) * 0.06}>
              <article className="relative">
                <p
                  aria-hidden
                  className="text-[56px] md:text-[72px] font-semibold leading-none text-fog tabular-nums tracking-tight"
                >
                  {f.year}
                </p>
                <h3 className="mt-6 text-h3-m md:text-h3 text-ink text-balance">
                  {f.title}
                </h3>
                <Hairline tone="gold" className="mt-6" />
                <p className="mt-6 max-w-prose text-body text-slate">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
