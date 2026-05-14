import Link from "next/link";
import { Container } from "@/components/primitives";
import { Logo } from "@/components/layout/logo";
import { mailHref, site, smsHref, telHref } from "@/lib/site";

/**
 * DESIGN.md footer is editorial, not a sitemap dump.
 * Four columns desktop, two columns tablet, stacked mobile.
 *   Col 1: Brand statement (slogan, address line)
 *   Col 2: Services
 *   Col 3: Company
 *   Col 4: Contact (phone, text, email, hours)
 *
 * Dark surface (Ink) per DESIGN.md "Dark sections are RARE — use them for
 * emphasis, Hero or Final CTA." Footer also counts as a closing emphasis.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <Container className="py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-8 max-w-prose text-body text-white/70">
              {site.taglines.home} Connecticut&apos;s Akuvox certified installer
              of security, intercoms, and structured cabling, since {site.established}.
            </p>
            <div
              aria-hidden
              className="mt-8 h-px w-12 bg-gold"
            />
            <p className="mt-6 text-body-sm text-mist">
              {site.serviceArea}
              <br />
              Licensed &amp; Insured
            </p>
          </div>

          <FooterCol
            title="Services"
            className="lg:col-span-3"
            items={site.nav.services.map((s) => ({ label: s.label, href: s.href }))}
          />

          <FooterCol
            title="Company"
            className="lg:col-span-2"
            items={[
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ]}
          />

          <div className="lg:col-span-3">
            <p className="text-micro uppercase tracking-eyebrow text-mist">
              Talk to us
            </p>
            <div aria-hidden className="mt-3 h-px w-12 bg-gold" />
            <ul className="mt-6 space-y-3 text-body-sm">
              <li>
                <a
                  href={telHref}
                  className="text-white hover:text-fog transition-colors tabular-nums"
                >
                  {site.phone.display}
                </a>
                <span className="ml-2 text-mist">Call</span>
              </li>
              <li>
                <a
                  href={smsHref}
                  className="text-white hover:text-fog transition-colors tabular-nums"
                >
                  {site.phone.display}
                </a>
                <span className="ml-2 text-mist">Text</span>
              </li>
              <li>
                <a
                  href={mailHref}
                  className="text-white hover:text-fog transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-8 text-micro uppercase tracking-eyebrow text-mist">
              Hours
            </p>
            <ul className="mt-3 space-y-1 text-body-sm text-white/70 tabular-nums">
              {site.hours.map((h) => (
                <li key={h.day}>
                  <span className="text-white">{h.day}</span>
                  <span className="ml-3 text-mist">{h.time}</span>
                </li>
              ))}
              <li className="pt-2 text-gold">24/7 emergency response</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-white/10 pt-8 text-body-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p className="tabular-nums">
            {site.trust.cert} · Cert {site.trust.certId}
          </p>
        </div>
      </Container>
    </footer>
  );
}

interface FooterColProps {
  title: string;
  items: { label: string; href: string }[];
  className?: string;
}

function FooterCol({ title, items, className }: FooterColProps) {
  return (
    <div className={className}>
      <p className="text-micro uppercase tracking-eyebrow text-mist">{title}</p>
      <div aria-hidden className="mt-3 h-px w-12 bg-gold" />
      <ul className="mt-6 space-y-3 text-body-sm">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className="text-white/85 hover:text-white transition-colors"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
