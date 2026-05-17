import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { whatToExpect } from "@/lib/contact-content";

/**
 * Section 04 of /contact. Three editorial step blocks separated by Fog
 * hairlines. Each step gets a Fog ordinal, title, gold hairline, body.
 *
 * Same pattern as WhySapphire / AboutCommitments / WorkflowBlocks. The
 * purpose: tell the visitor exactly what happens after they call, removing
 * the "what if I call?" friction.
 */
export function WhatToExpect() {
  const { eyebrow, title, intro, steps } = whatToExpect;

  return (
    <Section bg="paper">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          deck={intro}
          tone="light"
        />

        <div className="mt-16 max-w-prose md:mt-24">
          {steps.map((s, i) => (
            <div key={s.number}>
              <Reveal>
                <article className="py-10 md:py-12">
                  <p
                    aria-hidden
                    className="text-[48px] md:text-[64px] font-semibold leading-none text-fog tabular-nums tracking-tight"
                  >
                    {s.number}
                  </p>
                  <h3 className="mt-6 text-h3-m md:text-h3 text-ink text-balance">
                    {s.title}
                  </h3>
                  <Hairline tone="gold" className="mt-6" />
                  <p className="mt-6 text-body text-slate">{s.body}</p>
                </article>
              </Reveal>
              {i < steps.length - 1 ? (
                <Hairline tone="fog" width="full" />
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
