import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { services } from "@/lib/home-content";

/**
 * 3 flat service cards.
 *   - 1 column mobile, 3 column lg
 *   - 1px Fog border, no shadow, no gradient (DESIGN.md: premium = flat)
 *   - "Learn more →" is a TEXT LINK with arrow, not a button
 */
export function ServicesOverview() {
  return (
    <Section bg="white" id="services">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="01 — What we do"
            title="Built for real-world protection."
            intro="One crew, three trades. From the camera at the front door to the cable behind the wall, Sapphire owns the whole stack."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-3 lg:gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <Link
                href={s.href}
                className="group flex h-full flex-col border border-fog bg-white p-8 transition-colors duration-200 hover:border-mist"
              >
                <s.icon
                  className="h-6 w-6 text-ink"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-12 text-h4 text-ink">{s.title}</h3>
                <p className="mt-3 max-w-prose text-body text-slate">{s.body}</p>
                <span className="mt-12 inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
