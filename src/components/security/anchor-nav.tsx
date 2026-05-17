"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 sticky anchor sub-nav — wireframe Option A.
 *
 * A horizontal-scroll chip strip inside a floating glass pill, sitting just
 * below the main floating glass nav. JetBrains Mono chips; the active chip
 * gets a gold border and gold text, set by an IntersectionObserver scroll-spy.
 *
 * The strip is `sticky` so it parks under the nav island as the four service
 * sections scroll past. Glassmorphism here matches the one sanctioned use
 * (the floating nav) — this strip reads as a second island of the same nav.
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
      // sticks below the ~76px floating glass nav island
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
                      ? "border-gold/55 bg-gold/[0.08] text-gold"
                      : "border-transparent text-white/55 hover:text-white"
                  )}
                >
                  <span
                    aria-hidden
                    className="mr-2 font-mono text-[9px] text-gold/70"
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
