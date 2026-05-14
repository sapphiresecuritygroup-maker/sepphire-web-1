"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/primitives";
import { cn } from "@/lib/utils";

/**
 * Sticky anchor nav strip. Sits below the page hero and sticks to the top of
 * the viewport as the user scrolls. Active state computed by IntersectionObserver
 * on the corresponding sections.
 *
 * Editorial small-caps labels, separated by 1px Fog vertical hairlines.
 * Active link gets an Ink underline. No background blur, no shadow.
 */
interface AnchorNavItem {
  id: string;
  label: string;
}

interface AnchorNavProps {
  items: AnchorNavItem[];
  /** sticky top offset matching the site header height. */
  topOffset?: string;
}

export function AnchorNav({ items, topOffset = "5rem" }: AnchorNavProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most-visible entry as active.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      {
        // Trigger when the section's top crosses 35% from the top of viewport.
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Service sections"
      className="sticky z-30 border-y border-fog bg-white"
      style={{ top: topOffset }}
    >
      <Container>
        <ul className="-mx-3 flex items-stretch overflow-x-auto">
          {items.map((item, i) => {
            const active = item.id === activeId;
            return (
              <li
                key={item.id}
                className={cn(
                  "shrink-0",
                  i > 0 && "border-l border-fog"
                )}
              >
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "block px-4 py-4 md:px-6 md:py-5",
                    "text-[12px] uppercase tracking-[0.16em] font-semibold transition-colors duration-150",
                    active
                      ? "text-ink underline decoration-ink decoration-1 underline-offset-[8px]"
                      : "text-mist hover:text-ink"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
