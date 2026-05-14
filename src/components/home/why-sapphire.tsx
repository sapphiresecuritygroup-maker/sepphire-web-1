import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { commitments, pullQuote } from "@/lib/home-content";

/**
 * Why Sapphire — 4 commitments as large paragraphs separated by hairlines.
 * NOT cards. NOT a grid. Editorial column reading.
 *
 * The pull-quote sits between commitments 2 and 3, set in display weight,
 * italic, with extra vertical air. Quiet emphasis, no decoration.
 */
export function WhySapphire() {
  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="05 — Our approach"
            title={
              <>
                Built like we&apos;d build it
                <br className="hidden md:block" />
                for our own home.
              </>
            }
            intro="Four commitments that shape every quote, install, and service call. They are not selling points. They are the way we work."
          />
        </Reveal>

        <div className="mt-16 max-w-prose md:mt-24">
          {commitments.map((c, i) => (
            <div key={c.title}>
              <Reveal>
                <article className="py-10 md:py-12">
                  <h3 className="text-h3-m md:text-h3 text-ink text-balance">
                    {c.title}
                  </h3>
                  <p className="mt-6 text-body text-slate">{c.body}</p>
                </article>
              </Reveal>
              {i < commitments.length - 1 ? (
                <Hairline tone="fog" width="full" />
              ) : null}

              {/* Pull-quote between commitments 2 and 3 (after index 1). */}
              {i === 1 ? (
                <Reveal>
                  <blockquote className="my-12 border-t border-b border-fog py-12 md:my-16 md:py-16">
                    <p className="text-[28px] md:text-[36px] leading-tight font-serif italic text-ink text-balance">
                      &ldquo;{pullQuote}&rdquo;
                    </p>
                  </blockquote>
                </Reveal>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
