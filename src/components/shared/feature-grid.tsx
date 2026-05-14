import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";

/**
 * 2x2 editorial feature grid.
 *
 *   Each item: oversized Fog ordinal, title, Fog hairline, body paragraph.
 *   No icons in colored circles, no boxes, no shadows.
 *
 * Used by Home (Capabilities) and Low Voltage (Standards). Parameterized so
 * both pages pass their own content.
 */
export interface FeatureGridItem {
  number: string;
  title: string;
  body: string;
}

interface FeatureGridProps {
  eyebrow: string;
  title: string;
  intro?: string;
  items: FeatureGridItem[];
  bg?: "white" | "paper";
}

export function FeatureGrid({
  eyebrow,
  title,
  intro,
  items,
  bg = "paper",
}: FeatureGridProps) {
  return (
    <Section bg={bg}>
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {items.map((c, i) => (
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
