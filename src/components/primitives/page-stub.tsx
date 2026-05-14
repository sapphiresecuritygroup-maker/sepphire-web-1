import { ReactNode } from "react";
import { Container, Eyebrow, Hairline, Section } from "@/components/primitives";

/**
 * Phase 2 placeholder. Renders the editorial hero primitive only — eyebrow,
 * title, hairline, intro. No section cards, no fake content. The real page
 * builds replace this file by file in Phase 3.
 */
interface PageStubProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  note?: string;
}

export function PageStub({ eyebrow, title, intro, note }: PageStubProps) {
  return (
    <Section size="hero" bg="white">
      <Container width="reading" className="max-w-content">
        <Eyebrow tone="mist">{eyebrow}</Eyebrow>
        <h1 className="mt-6 text-display-m md:text-display text-ink text-balance">
          {title}
        </h1>
        <Hairline tone="gold" className="mt-10" />
        {intro ? (
          <p className="mt-10 max-w-prose text-body-lg text-slate">{intro}</p>
        ) : null}
        {note ? (
          <p className="mt-16 max-w-prose text-body-sm text-mist">{note}</p>
        ) : null}
      </Container>
    </Section>
  );
}
