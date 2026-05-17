import { ShieldCheck } from "lucide-react";
import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { certifications } from "@/lib/about-content";
import { CertGallery } from "./cert-gallery";

/**
 * Section 04 of /about — "Certifications & Partnerships". Light field
 * chapter. Three editorial blocks separated by Fog hairlines.
 *
 * Block 1 (Akuvox) is the page centerpiece: the real certificate, gallery-
 * framed and click-to-zoom via <CertGallery />, paired with the credential
 * copy. Blocks 2 (Brands) and 3 (Licensed) are standard editorial columns.
 *
 * Block 3 (Licensed) is a credibility statement only — no license number is
 * displayed. See about-content.ts for the rationale (CT license pending).
 */
export function CertificationsBlock() {
  const { eyebrow, title, intro, akuvox, brands, licensed } = certifications;

  return (
    <Section bg="paper">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} deck={intro} tone="light" />

        <div className="mt-16 md:mt-24">
          {/* Block 1 — Akuvox (featured): framed certificate + credential copy */}
          <Reveal>
            <article className="grid items-center gap-10 border-l border-gold pl-6 md:grid-cols-[1.05fr_1fr] md:gap-14 md:pl-10">
              <CertGallery
                image={akuvox.image}
                certNumber={akuvox.certNumber}
                certDate={akuvox.certDate}
              />
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                  {akuvox.badge.replace(/^★\s*/, "")}
                </p>
                <h3 className="mt-5 text-h3-m md:text-h3 text-ink text-balance">
                  {akuvox.title}
                </h3>
                <p className="mt-5 max-w-prose text-body text-slate">
                  {akuvox.body}
                </p>
                <p className="mt-5 font-mono text-micro uppercase tracking-eyebrow text-mist tabular-nums">
                  Cert # {akuvox.certNumber} · {akuvox.certDate}
                </p>
              </div>
            </article>
          </Reveal>

          <Hairline tone="fog" width="full" className="my-2" />

          {/* Block 2 — Authorized partners */}
          <Reveal>
            <article className="py-10 md:py-12">
              <p className="text-micro uppercase tracking-eyebrow text-mist">
                {brands.label}
              </p>
              <h3 className="mt-5 text-h3-m md:text-h3 text-ink text-balance">
                {brands.title}
              </h3>
              <p className="mt-5 max-w-prose text-body text-slate">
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

          {/* Block 3 — Licensed & Insured (statement only, no number) */}
          <Reveal>
            <article className="py-10 md:py-12">
              <p className="text-micro uppercase tracking-eyebrow text-mist">
                {licensed.label}
              </p>
              <h3 className="mt-5 text-h3-m md:text-h3 text-ink text-balance">
                {licensed.title}
              </h3>
              <p className="mt-5 max-w-prose text-body text-slate">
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
 * Inline brand wordmark row. Monochrome Mist-to-Ink treatment matching
 * home's BrandGrid. Akuvox gets a gold "Certified" micro-line.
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
