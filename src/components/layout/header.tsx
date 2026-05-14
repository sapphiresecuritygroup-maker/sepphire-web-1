"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { ButtonLink } from "@/components/primitives";
import { Logo } from "@/components/layout/logo";
import { site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md header rules:
 *   - Sticky, NO glassmorphism (solid white, never backdrop-blur)
 *   - Hairline bottom divider appears after scroll
 *   - Phone CTA uses Primary button (Ink bg, white text)
 *   - Mobile hamburger opens full-screen Ink overlay with serious typography
 *   - No decorative chrome, no shadows
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 bg-white transition-colors duration-200",
          scrolled && "border-b border-fog"
        )}
      >
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6 md:h-20 md:px-8 lg:px-12">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8"
          >
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-body-sm font-medium text-ink/80 hover:text-ink transition-colors"
              >
                Services
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    servicesOpen && "rotate-180"
                  )}
                  strokeWidth={2}
                />
              </button>
              <div
                role="menu"
                className={cn(
                  "absolute left-0 top-full pt-3 transition-opacity duration-150",
                  servicesOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                )}
              >
                <div className="w-80 border border-fog bg-white p-2">
                  {site.nav.services.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="block p-3 hover:bg-paper"
                    >
                      <div className="text-body-sm font-semibold text-ink">
                        {s.label}
                      </div>
                      <div className="mt-1 text-[13px] text-slate">
                        {s.note}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="text-body-sm font-medium text-ink/80 hover:text-ink transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-body-sm font-medium text-ink/80 hover:text-ink transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={telHref}
              className="hidden md:inline-flex"
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              {site.phone.display}
            </ButtonLink>
            <ButtonLink
              href={telHref}
              size="md"
              className="md:hidden h-11 w-11 px-0 py-0"
              aria-label={`Call ${site.phone.display}`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-ink"
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      <MobileOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}

interface MobileOverlayProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen Ink overlay. Serious typography — large display weight,
 * left-aligned (DESIGN.md: never center long lists), Mist secondary text,
 * gold hairline as the section divider.
 */
function MobileOverlay({ open, onClose }: MobileOverlayProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={cn(
        "fixed inset-0 z-50 bg-ink text-white transition-opacity duration-300",
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="mx-auto flex h-full max-w-content flex-col px-6 md:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Logo tone="dark" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center text-white"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="mt-12 flex-1 overflow-y-auto pb-12">
          <p className="text-micro uppercase tracking-eyebrow text-mist">
            Services
          </p>
          <div className="mt-4 h-px w-12 bg-gold" aria-hidden />
          <ul className="mt-8 space-y-6">
            {site.nav.services.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  onClick={onClose}
                  className="block"
                >
                  <span className="block text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-white hover:text-fog transition-colors">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-body-sm text-mist">
                    {s.note}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-16 text-micro uppercase tracking-eyebrow text-mist">
            Company
          </p>
          <div className="mt-4 h-px w-12 bg-gold" aria-hidden />
          <ul className="mt-8 space-y-5">
            {[
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onClose}
                  className="text-[28px] leading-[1.3] font-semibold tracking-[-0.02em] text-white hover:text-fog transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="pb-8 pt-6 border-t border-white/10">
          <p className="text-micro uppercase tracking-eyebrow text-mist">
            Talk to us
          </p>
          <a
            href={telHref}
            onClick={onClose}
            className="mt-3 inline-block text-[24px] font-semibold tracking-tight tabular-nums text-white"
          >
            {site.phone.display}
          </a>
          <p className="mt-2 text-body-sm text-mist">
            24/7 emergency · All of Connecticut
          </p>
        </div>
      </div>
    </div>
  );
}
