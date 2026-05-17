"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * E3 floating glass nav. DESIGN.md "Floating glass nav": centered floating
 * island, pill-shaped, backdrop-blur. The one sanctioned glassmorphism.
 *
 * Desktop: logo + text links + gold phone CTA.
 * Mobile (<lg): logo + gold CTA + menu button → full-screen Ink overlay.
 */
const NAV_LINKS = [
  { label: "Security", href: "/security" },
  { label: "Low Voltage", href: "/low-voltage" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function ShieldMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]">
      <path
        d="M12 2 L21 7 V13 C21 18 17 21.5 12 23 C7 21.5 3 18 3 13 V7 Z"
        stroke="#C9A961"
        strokeWidth="1.4"
        fill="rgba(201,169,97,0.08)"
      />
      <path
        d="M12 8 L15 10 V13.5 C15 15.5 13.8 16.8 12 17.4 C10.2 16.8 9 15.5 9 13.5 V10 Z"
        fill="#C9A961"
      />
    </svg>
  );
}

export function GlassNav() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[80] flex justify-center p-5">
        <nav
          className={cn(
            "flex items-center gap-2 rounded-full py-2 pl-[22px] pr-2",
            "border border-white/[0.08] bg-ink-2/[0.72] shadow-[0_8px_40px_rgba(0,0,0,0.4)]",
            "backdrop-blur-nav"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 pr-2 text-[15px] font-extrabold tracking-[-0.01em] text-white"
            onClick={() => setOpen(false)}
          >
            <ShieldMark />
            SAPPHIRE
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-full px-3.5 py-2.5 text-[13.5px] font-medium",
                  "text-white/[0.62] transition-colors duration-300 ease-house",
                  "hover:bg-white/[0.05] hover:text-white"
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <a
            href={telHref}
            className={cn(
              "ml-1 hidden items-center gap-2.5 rounded-full bg-gold px-[18px] py-2.5 sm:inline-flex",
              "text-[13px] font-bold tracking-[0.01em] text-ink",
              "transition-colors duration-300 ease-house hover:bg-gold-bright"
            )}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span className="tabular-nums">{site.phone.display}</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white/[0.06] text-white lg:hidden"
          >
            {open ? (
              <X className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={2} />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile overlay */}
      {open ? (
        <div className="fixed inset-0 z-[75] flex flex-col bg-ink lg:hidden">
          <div className="flex flex-col gap-1 px-6 pb-10 pt-28">
            {NAV_LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/[0.07] py-5 text-[28px] font-extrabold tracking-[-0.02em] text-white"
              >
                <span className="mr-3 font-mono text-label text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {l.label}
              </Link>
            ))}
          </div>
          <a
            href={telHref}
            onClick={() => setOpen(false)}
            className="mx-6 mt-auto mb-10 flex items-center justify-center gap-3 rounded-full bg-gold py-4 text-[16px] font-bold text-ink"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            <span className="tabular-nums">Call {site.phone.display}</span>
          </a>
        </div>
      ) : null}
    </>
  );
}
