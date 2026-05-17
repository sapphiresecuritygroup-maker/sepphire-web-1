import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { brands } from "@/lib/home-content";
import type { Brand } from "@/lib/home-content";

/**
 * E3 brands section — dark chapter. Authorized-equipment logos inside a
 * double-bezel stage.
 *
 * Brands with a `logo` file render as monochrome images (grayscale → white
 * via filter), warming to full color on hover. Brands without a logo file
 * render as styled text wordmarks (samsung / hikvision / butterflymx /
 * aiphone — pending official logo files from the client).
 *
 * Akuvox is rendered as a unified gold-bordered unit: logo + "Certified
 * Installer" badge read as one element. On mobile it spans the full row
 * width since it is the most important brand.
 *
 * Mobile layout: 2 logos per row, identical 28px logo height, generous
 * vertical rhythm, and a hairline divider between the Cameras and Intercoms
 * groups.
 */
const LOGO_IMG =
  "w-auto object-contain opacity-70 [filter:grayscale(1)_brightness(0)_invert(1)] transition-[filter,opacity] duration-300 ease-house hover:opacity-100 hover:[filter:none]";

/** Akuvox — logo + certified badge, visually unified in a gold frame. */
function CertifiedCell({ brand }: { brand: Brand }) {
  return (
    <li className="col-span-2 sm:col-span-1">
      <div className="mx-auto flex max-w-[260px] flex-col items-center gap-2.5 rounded-core border border-gold/35 bg-gold/[0.05] px-5 py-4 sm:max-w-none">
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
            <span className="text-[17px] font-bold tracking-tight text-mist md:text-[19px]">
              {brand.name}
            </span>
          )}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/[0.1] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-gold">
          <ShieldCheck className="h-3 w-3" strokeWidth={2} />
          Certified Installer
        </span>
      </div>
    </li>
  );
}

/** Standard brand — monochrome logo image or styled text wordmark. */
function BrandCell({ brand }: { brand: Brand }) {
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
          <span className="text-[17px] font-bold tracking-tight text-mist transition-colors duration-300 ease-house hover:text-white md:text-[19px]">
            {brand.name}
          </span>
        )}
      </span>
    </li>
  );
}

export function BrandsSection() {
  return (
    <section className="bg-ink py-21 md:py-33">
      <Container>
        <SectionHeading
          split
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
          <div className="rounded-bezel-xl border border-white/[0.07] bg-white/[0.025] p-2">
            <div className="relative overflow-hidden rounded-stage-lg bg-ink-2 px-6 py-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] md:px-12 md:py-14">
              <div className="e3-dotgrid pointer-events-none absolute inset-0" />
              {/* 96px group spacing on mobile, tighter on desktop. */}
              <div className="relative z-[2] flex flex-col gap-24 md:gap-12">
                {brands.rows.map((row, ri) => (
                  <div key={row.label}>
                    {/* Hairline above the second group — stronger mobile
                        separation between Cameras and Intercoms. */}
                    {ri > 0 ? (
                      <div
                        aria-hidden
                        className="mb-12 h-px w-full bg-white/[0.09] md:hidden"
                      />
                    ) : null}
                    <p className="mb-8 flex items-center gap-2 font-mono text-micro uppercase tracking-eyebrow text-mist">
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
