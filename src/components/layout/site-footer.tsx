import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives";
import { mailHref, site, smsHref, telHref } from "@/lib/site";

/**
 * E3 site footer. DESIGN.md footer: dark, border-top, mono meta line.
 *
 * The E3 mockup footer is a single meta row. For a real 6-page site this
 * adds a compact nav + contact tier above that row, kept in the E3 mono
 * register so it reads as an instrument panel footer, not a sitemap dump.
 */
const FOOTER_NAV = [
  { label: "Security & Surveillance", href: "/security" },
  { label: "Low Voltage & Cabling", href: "/low-voltage" },
  { label: "Maintenance & Support", href: "/maintenance" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Image
              src="/sapphire-emblem.webp"
              alt="Sapphire Security"
              width={220}
              height={244}
              className="mb-5 h-12 w-auto"
            />
            <p className="text-[15px] font-extrabold tracking-[-0.01em] text-white">
              SAPPHIRE SECURITY GROUP
            </p>
            <p className="mt-4 max-w-[34ch] text-body-sm text-white/[0.55]">
              Connecticut&apos;s Akuvox certified installer of security,
              intercoms, and structured cabling. Owner led since 2016.
            </p>
            <p className="mt-6 font-mono text-label uppercase tracking-label text-gold">
              Solid as Sapphire. Secure as Stone.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-3">
            <p className="font-mono text-micro uppercase tracking-eyebrow text-mist">
              Services
            </p>
            {FOOTER_NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-body-sm text-white/[0.62] transition-colors duration-300 ease-house hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-micro uppercase tracking-eyebrow text-mist">
              Contact
            </p>
            <a
              href={telHref}
              className="text-body-sm text-white/[0.62] transition-colors duration-300 ease-house hover:text-white"
            >
              Call <span className="tabular-nums">{site.phone.display}</span>
            </a>
            <a
              href={smsHref}
              className="text-body-sm text-white/[0.62] transition-colors duration-300 ease-house hover:text-white"
            >
              Text <span className="tabular-nums">{site.phone.display}</span>
            </a>
            <a
              href={mailHref}
              className="break-all text-body-sm text-white/[0.62] transition-colors duration-300 ease-house hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </div>

        {/* Meta line — verbatim E3 mockup footer */}
        <div className="mt-14 border-t border-white/[0.07] pt-8">
          <p className="font-mono text-label uppercase tracking-label text-white/40">
            Connecticut · Est. {site.established} · Akuvox Cert №
            {site.trust.certId} · Licensed &amp; Insured
          </p>
        </div>
      </Container>
    </footer>
  );
}
