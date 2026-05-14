import { ShieldCheck } from "lucide-react";
import {
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { brandRows } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * Brands grid. Two rows: Cameras, Intercoms.
 *
 * Phase 1: wordmarks in Mist (acts as the "monochrome ink" filter from
 * DESIGN.md). On hover the wordmark darkens to Ink. When real PNG/SVG
 * logos arrive, swap <BrandWordmark /> for <Image className="grayscale
 * hover:grayscale-0"> with no other layout changes.
 *
 * Akuvox is marked with a gold "Certified Installer" badge below the
 * wordmark per DESIGN.md (gold = seasoning, this is exactly the kind of
 * sparing use the design system endorses).
 */
export function BrandGrid() {
  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 — Technology partners"
            title="Industry-leading equipment, expertly installed."
            intro="The brands clients ask for by name. The brands we have hung on Connecticut walls in every weather since 2016."
          />
        </Reveal>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-20">
          {brandRows.map((row, rowIdx) => (
            <Reveal key={row.label} delay={rowIdx * 0.05}>
              <div>
                <p className="text-micro uppercase tracking-eyebrow text-mist">
                  {row.label}
                </p>
                <ul className="mt-8 grid grid-cols-2 items-end gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
                  {row.brands.map((b) => (
                    <li key={b.name} className="flex flex-col items-start">
                      <BrandWordmark name={b.name} />
                      {b.certified ? (
                        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                          Certified Installer
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function BrandWordmark({ name }: { name: string }) {
  return (
    <span
      className={cn(
        "block text-[18px] md:text-[20px] font-semibold tracking-tight",
        "text-mist transition-colors duration-200 hover:text-ink"
      )}
    >
      {name}
    </span>
  );
}
