import {
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  ScopeCallout,
  Section,
} from "@/components/primitives";
import type { ServiceSectionData } from "@/lib/security-content";
import { cn } from "@/lib/utils";

/**
 * Alternating two-column editorial section. Text on one side, ScopeCallout
 * on the other. The `reverse` flag swaps which side gets which.
 *
 * Background alternates white / paper / white / paper based on `bg` prop.
 *
 * Optional `trustNote` renders a quiet single-sentence line under the row,
 * separated by a Fog hairline.
 */
interface ServiceSectionProps {
  data: ServiceSectionData;
  reverse?: boolean;
  bg?: "white" | "paper";
}

export function ServiceSection({
  data,
  reverse = false,
  bg = "white",
}: ServiceSectionProps) {
  return (
    <Section bg={bg} id={data.id} aria-labelledby={`${data.id}-title`}>
      <Container>
        <Reveal>
          <article className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
            {/* Text column */}
            <div
              className={cn(
                "md:col-span-7 lg:col-span-7",
                reverse ? "md:order-2" : "md:order-1"
              )}
            >
              <Hairline tone="fog" width="short" className="mb-12" />
              <Eyebrow tone="mist">{data.eyebrow}</Eyebrow>
              <h2
                id={`${data.id}-title`}
                className="mt-6 text-h2-m md:text-h2 text-ink text-balance"
              >
                {data.title}
              </h2>
              <Hairline tone="gold" className="mt-8" />
              <div className="mt-8 space-y-6 max-w-prose">
                {data.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-body text-slate">
                    {p}
                  </p>
                ))}
              </div>
              <ul className="mt-10 space-y-4 max-w-prose">
                {data.features.map((f) => (
                  <li key={f} className="flex gap-4 text-body text-ink">
                    <span
                      aria-hidden
                      className="mt-3 inline-block h-px w-4 shrink-0 bg-gold"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scope callout column */}
            <div
              className={cn(
                "md:col-span-5 lg:col-span-5",
                reverse ? "md:order-1" : "md:order-2"
              )}
            >
              <ScopeCallout
                scope={data.scope}
                featured={data.featured}
                badge={data.badge}
              />
            </div>
          </article>
        </Reveal>

        {data.trustNote ? (
          <Reveal delay={0.1}>
            <div className="mt-20 border-t border-fog pt-8">
              <p className="text-body-sm text-mist">{data.trustNote}</p>
            </div>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
