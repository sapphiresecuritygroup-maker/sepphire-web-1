import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  ScopeCallout,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { audiences } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * Three audience blocks. Alternating left/right text + image rows.
 * NOT cards in a grid. Editorial layout.
 *
 * Image slot is a placeholder while real install photography is pending.
 * Replace <ImagePlaceholder /> with <Image src="..." /> when Sol provides
 * a hero photo per audience.
 */
export function Audiences() {
  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 — Who we serve"
            title="Different needs. Same standard."
            intro="Homeowners, contractors, and businesses. The work changes. The install quality does not."
          />
        </Reveal>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
          {audiences.map((a, i) => (
            <AudienceRow key={a.title} item={a} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

interface AudienceRowProps {
  item: (typeof audiences)[number];
  reverse: boolean;
}

function AudienceRow({ item, reverse }: AudienceRowProps) {
  return (
    <Reveal>
      <article className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <div
          className={cn(
            "md:col-span-6",
            reverse ? "md:order-2" : "md:order-1"
          )}
        >
          <Eyebrow tone="gold">{item.label}</Eyebrow>
          <h3 className="mt-6 max-w-prose text-h3-m md:text-h3 text-ink text-balance">
            {item.title}
          </h3>
          <Hairline tone="fog" className="mt-8" />
          <div className="mt-8 space-y-6">
            {item.paragraphs.map((p, idx) => (
              <p key={idx} className="max-w-prose text-body text-slate">
                {p}
              </p>
            ))}
          </div>
          <Link
            href={item.ctaHref}
            className="mt-10 inline-flex items-center gap-2 text-[14px] font-semibold text-ink hover:opacity-70 transition-opacity"
          >
            {item.ctaLabel}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <div
          className={cn(
            "md:col-span-6",
            reverse ? "md:order-1" : "md:order-2"
          )}
        >
          <ScopeCallout scope={item.scope} />
        </div>
      </article>
    </Reveal>
  );
}
