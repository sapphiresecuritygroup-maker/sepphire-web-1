"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 /low-voltage sticky anchor sub-nav.
 *
 * Same structural pattern as /security's anchor-nav: a horizontal-scroll chip
 * strip in a floating glass pill below the main nav, IntersectionObserver
 * scroll-spy. E3 differentiation: the active chip uses the TEAL engineering
 * accent (#5EEAD4), not gold — gold is reserved for /security. Glassmorphism
 * here matches the one sanctioned use (the floating nav).
 *
 * The strip is `sticky`; the page wraps the nav + service sections in one
 * positioned container so it releases once the sections scroll past.
 */
interface AnchorNavItem {
  id: string;
  label: string;
}

interface AnchorNavProps {
  items: AnchorNavItem[];
}

export function AnchorNav({ items }: AnchorNavProps) {
  const [activeId, setActiveId] = useState<string | null>(
    items[0]?.id ?? null
  );

  useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Service sections"
      className="sticky top-[84px] z-[60] flex justify-center px-5"
    >
      <div
        className={cn(
          "max-w-full overflow-hidden rounded-full",
          "border border-white/[0.08] bg-ink-2/[0.78] shadow-[0_8px_30px_rgba(0,0,0,0.4)]",
          "backdrop-blur-nav"
        )}
      >
        <ul className="flex gap-1.5 overflow-x-auto px-1.5 py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => {
            const active = item.id === activeId;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "block rounded-full border px-3.5 py-2",
                    "font-mono text-[10px] uppercase tracking-[0.1em] whitespace-nowrap",
                    "transition-[color,border-color,background-color] duration-300 ease-house",
                    active
                      ? "border-[#5EEAD4]/55 bg-[#5EEAD4]/[0.09] text-[#5EEAD4]"
                      : "border-transparent text-white/55 hover:text-white"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mr-2 font-mono text-[9px]",
                      active ? "text-[#5EEAD4]/70" : "text-white/35"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
