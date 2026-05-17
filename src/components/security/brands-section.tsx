import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { brands } from "@/lib/security-content";
import type { SecurityBrand } from "@/lib/security-content";

/**
 * E3 /security brands section — light field chapter.
 *
 * Two labeled rows: SURVEILLANCE brands and INTERCOM brands. Logos render
 * monochrome (grayscale dark), warming to full color on hover. Akuvox renders
 * as a gold-bordered certified unit, prominent. Light variant of the home
 * brands grid: paper card surface, ink dividers, on-light eyebrow.
 */
const LOGO_IMG =
  "w-auto object-contain opacity-60 [filter:grayscale(1)] transition-[filter,opacity] duration-300 ease-house hover:opacity-100 hover:[filter:none]";

function CertifiedCell({ brand }: { brand: SecurityBrand }) {
  return (
    <li className="col-span-2 sm:col-span-1">
      <div className="mx-auto flex max-w-[260px] flex-col items-center gap-2.5 rounded-core border border-gold/45 bg-gold/[0.07] px-5 py-4 sm:max-w-none">
        <span className="flex h-7 items-center justify-center md:h-9">
          {brand.logo ? (
            <Image
              src={`/logos/${brand.logo}`}
              alt={`${brand.name} logo`}
              width={160}
              height={40}
              className={`h-7 md:h-9 ${LOGO_IMG}`}
            />
          ) : (
            <span className="text-[17px] font-bold tracking-tight text-slate md:text-[19px]">
              {brand.name}
            </span>
          )}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-gold/[0.14] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9a7e3c]">
          <ShieldCheck className="h-3 w-3" strokeWidth={2} />
          Certified Installer
        </span>
      </div>
    </li>
  );
}

function BrandCell({ brand }: { brand: SecurityBrand }) {
  if (brand.certified) return <CertifiedCell brand={brand} />;
  return (
    <li className="flex flex-col items-center justify-center text-center">
      <span className="flex h-7 items-center justify-center md:h-9">
        {brand.logo ? (
          <Image
            src={`/logos/${brand.logo}`}
            alt={`${brand.name} logo`}
            width={160}
            height={40}
            className={`h-7 md:h-9 ${LOGO_IMG}`}
          />
        ) : (
          <span className="text-[17px] font-bold tracking-tight text-slate transition-colors duration-300 ease-house hover:text-ink md:text-[19px]">
            {brand.name}
          </span>
        )}
      </span>
    </li>
  );
}

export function SecurityBrandsSection() {
  return (
    <section className="bg-paper py-21 text-ink md:py-33">
      <Container>
        <SectionHeading
          split
          tone="light"
          eyebrow={brands.eyebrow}
          title={
            <>
              {brands.titleLead}{" "}
              <span className="text-gold">{brands.titleGold}</span>
            </>
          }
          deck={brands.deck}
          className="mb-16 md:mb-18"
        />

        <Reveal delay={0.12}>
          <div className="rounded-bezel-xl border border-fog bg-paper-2 p-2 shadow-[0_24px_60px_-40px_rgba(10,14,26,0.3)]">
            <div className="relative overflow-hidden rounded-stage-lg border border-fog/70 bg-paper-2 px-6 py-12 md:px-12 md:py-14">
              <div className="e3-gridlines pointer-events-none absolute inset-0" />
              <div className="relative z-[2] flex flex-col gap-20 md:gap-12">
                {brands.rows.map((row, ri) => (
                  <div key={row.label}>
                    {ri > 0 ? (
                      <div
                        aria-hidden
                        className="mb-12 h-px w-full bg-fog md:hidden"
                      />
                    ) : null}
                    <p className="mb-8 flex items-center gap-2 font-mono text-micro uppercase tracking-eyebrow text-slate">
                      <span
                        aria-hidden
                        className="h-[5px] w-[5px] rounded-full bg-gold"
                      />
                      {row.label}
                    </p>
                    <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-y-10 lg:grid-cols-6">
                      {row.brands.map((b) => (
                        <BrandCell key={b.name} brand={b} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
