import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { commitments } from "@/lib/about-content";

/**
 * Section 05 of /about. Three commitments as editorial paragraphs
 * separated by Fog hairlines. Mirrors the home page WhySapphire pattern
 * exactly, with /about-specific copy.
 *
 * Closes with a quiet "one thing we won't do" note in italic serif.
 */
export function AboutCommitments() {
  const { eyebrow, title, intro, items, closingNote } = commitments;

  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            deck={intro}
            tone="light"
          />
        </Reveal>

        <div className="mt-16 max-w-prose md:mt-24">
          {items.map((c, i) => (
            <div key={c.title}>
              <Reveal>
                <article className="py-10 md:py-12">
                  <h3 className="text-h3-m md:text-h3 text-ink text-balance">
                    {c.title}
                  </h3>
                  <p className="mt-6 text-body text-slate">{c.body}</p>
                </article>
              </Reveal>
              {i < items.length - 1 ? (
                <Hairline tone="fog" width="full" />
              ) : null}
            </div>
          ))}

          {/* Closing italic note: "one thing we won't do" */}
          <Reveal>
            <div className="mt-12 border-t border-fog pt-12 md:mt-16 md:pt-16">
              <p className="text-[22px] md:text-[26px] leading-snug font-serif italic text-ink text-balance">
                {closingNote}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
