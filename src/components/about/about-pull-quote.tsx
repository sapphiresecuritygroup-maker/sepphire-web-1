import { Container, Section } from "@/components/primitives";
import { PullQuoteFull } from "@/components/shared/pull-quote-full";
import { pullQuote } from "@/lib/about-content";

/**
 * Section 03 of /about. Standalone full-width editorial pull-quote.
 * Thin wrapper around the shared PullQuoteFull primitive.
 */
export function AboutPullQuote() {
  return (
    <Section bg="paper">
      <Container>
        <PullQuoteFull
          quote={pullQuote.quote}
          attribution={pullQuote.attribution}
        />
      </Container>
    </Section>
  );
}
