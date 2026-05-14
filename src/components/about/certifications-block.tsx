import { ShieldCheck } from "lucide-react";
import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { certifications } from "@/lib/about-content";

/**
 * Section 04 of /about. Three editorial blocks separated by Fog hairlines.
 *
 * Mirrors the WhySapphire / WorkflowBlocks pattern (no cards, no grid).
 * Block 1 (Akuvox) gets a gold left border + gold ShieldCheck badge as
 * the featured credential. Blocks 2 (Brands) and 3 (Licensed) are
 * standard editorial columns.
 *
 * Block 2 inlines brand wordmarks using the same monochrome treatment
 * as home's BrandGrid (per E1 decision).
 */
export function CertificationsBlock() {
  const { eyebrow, title, intro, akuvox, brands, licensed } = certifications;

  return (
    <Section bg="white">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        </Reveal>

        <div className="mt-16 max-w-prose md:mt-24 md:max-w-none">
          {/* Block 1 — Akuvox (featured, gold-accented) */}
          <Reveal>
            <article className="border-l border-gold py-10 pl-8 md:py-12 md:pl-10">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                {akuvox.badge.replace(/^★\s*/, "")}
              </p>
              <h3 className="mt-6 text-h3-m md:text-h3 text-ink text-balance">
                {akuvox.title}
              </h3>
              <p className="mt-6 max-w-prose text-body text-slate">
                {akuvox.body}
              </p>
              <p className="mt-4 text-micro uppercase tracking-eyebrow text-mist tabular-nums">
                Cert # {akuvox.certNumber} · {akuvox.certDate}
              </p>
            </article>
          </Reveal>

          <Hairline tone="fog" width="full" />

          {/* Block 2 — Authorized partners (reuses BrandWordmark style per E1) */}
          <Reveal>
            <article className="py-10 md:py-12">
              <p className="text-micro uppercase tracking-eyebrow text-mist">
                {brands.label}
              </p>
              <h3 className="mt-6 text-h3-m md:text-h3 text-ink text-balance">
                {brands.title}
              </h3>
              <p className="mt-6 max-w-prose text-body text-slate">
                {brands.body}
              </p>

              <div className="mt-10 space-y-8">
                <BrandRow label="Cameras" brands={[...brands.cameraBrands]} />
                <BrandRow
                  label="Intercoms"
                  brands={[...brands.intercomBrands]}
                  highlightAkuvox
                />
              </div>
            </article>
          </Reveal>

          <Hairline tone="fog" width="full" />

          {/* Block 3 — Licensed & Insured */}
          <Reveal>
            <article className="py-10 md:py-12">
              <p className="text-micro uppercase tracking-eyebrow text-mist">
                {licensed.label}
              </p>
              <h3 className="mt-6 text-h3-m md:text-h3 text-ink text-balance">
                {licensed.title}
              </h3>
              <p className="mt-6 max-w-prose text-body text-slate">
                {licensed.body}
              </p>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Inline brand wordmark row. Same monochrome Mist-to-Ink treatment
 * as home's BrandGrid (per E1). Akuvox gets a gold "Certified" micro-line.
 */
function BrandRow({
  label,
  brands,
  highlightAkuvox = false,
}: {
  label: string;
  brands: string[];
  highlightAkuvox?: boolean;
}) {
  return (
    <div>
      <p className="text-micro uppercase tracking-eyebrow text-mist">{label}</p>
      <ul className="mt-4 grid grid-cols-2 items-end gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((name) => (
          <li key={name} className="flex flex-col items-start">
            <span className="block text-[16px] md:text-[18px] font-semibold tracking-tight text-mist transition-colors duration-200 hover:text-ink">
              {name}
            </span>
            {highlightAkuvox && name === "Akuvox" ? (
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                Certified
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
