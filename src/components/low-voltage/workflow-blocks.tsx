import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { workflow } from "@/lib/low-voltage-content";

/**
 * "How we work with the GC" — Block B of the contractor-specific section.
 *
 * Pattern mirrors the Home page Why Sapphire commitments: 4 paragraphs,
 * each a short title + 2-3 sentence body, separated by Fog hairlines.
 * No cards, no grid. Reads as editorial column.
 */
export function WorkflowBlocks() {
  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="06 — Workflow"
            title="How we work with the GC."
            intro="Sapphire respects the trades schedule. Pre-wire arrives when framing is up, trim out lands before handoff, documentation in the closeout package."
          />
        </Reveal>

        <div className="mt-16 max-w-prose md:mt-24">
          {workflow.map((w, i) => (
            <div key={w.title}>
              <Reveal>
                <article className="py-10 md:py-12">
                  <h3 className="text-h3-m md:text-h3 text-ink text-balance">
                    {w.title}
                  </h3>
                  <p className="mt-6 text-body text-slate">{w.body}</p>
                </article>
              </Reveal>
              {i < workflow.length - 1 ? (
                <Hairline tone="fog" width="full" />
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
