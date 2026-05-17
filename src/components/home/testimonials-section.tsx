"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, EyebrowPill, Reveal } from "@/components/primitives";
import { testimonials } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * E3 testimonials — light chapter. Horizontal scroll-snap carousel.
 *
 *   Desktop: ~3 cards visible + one peeking, plus left/right arrow buttons
 *            floating on the section edges (disabled at the ends).
 *   Mobile:  1 card + ~0.3 of the next peeking. Arrows hidden — touch swipe
 *            + the scrollbar indicator carry navigation.
 *   Native CSS scroll-snap-x. Mouse-drag handled here; touch swipe is native.
 *   No autoplay.
 *
 * All quotes are PLACEHOLDER copy — replace with real client quotes at
 * handoff. See home-content.ts.
 */

/* Five gold stars — placeholder rating, realistic for handoff content. */
function StarRating() {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label="Rated 5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          aria-hidden
        >
          <path
            d="M12 2.2l2.95 5.98 6.6.96-4.77 4.65 1.12 6.57L12 17.98 6.1 20.34l1.12-6.57L2.45 9.14l6.6-.96z"
            fill="#C9A961"
          />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Tolerance covers the scroller's scroll-snap rest offset (its left
  // padding, 20–40px) so the first/last card counts as a true edge.
  const syncEdges = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const EDGE = 48;
    setAtStart(el.scrollLeft <= EDGE);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - EDGE);
  }, []);

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);
    return () => window.removeEventListener("resize", syncEdges);
  }, [syncEdges]);

  function step(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * 400, behavior: "smooth" });
  }

  function onPointerDown(e: React.PointerEvent) {
    const el = scroller.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  }
  function onPointerMove(e: React.PointerEvent) {
    const el = scroller.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startLeft - dx;
  }
  function endDrag() {
    drag.current.active = false;
    setDragging(false);
  }

  return (
    <section className="bg-paper py-21 text-ink md:py-33">
      <Container>
        <Reveal>
          <EyebrowPill tone="light" className="mb-6">
            {testimonials.eyebrow}
          </EyebrowPill>
          {/* Responsive clamp keeps the heading from clipping at 375px. */}
          <h2 className="mb-12 max-w-[18ch] text-[clamp(26px,7vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink text-balance md:mb-14">
            {testimonials.titleLead}{" "}
            <span className="text-gold">{testimonials.titleGold}</span>
          </h2>
        </Reveal>
      </Container>

      {/* Scroller + edge arrows */}
      <Reveal delay={0.08}>
        <div className="relative">
          {/* Left arrow — desktop only */}
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => step(-1)}
            disabled={atStart}
            className={cn(
              "absolute left-4 top-1/2 z-[3] hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full md:grid",
              "border border-fog bg-paper-2 text-ink shadow-[0_6px_24px_rgba(10,14,26,0.1)]",
              "transition-all duration-300 ease-house",
              "hover:border-mist hover:text-gold",
              "disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-fog disabled:hover:text-ink"
            )}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          </button>
          {/* Right arrow — desktop only */}
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => step(1)}
            disabled={atEnd}
            className={cn(
              "absolute right-4 top-1/2 z-[3] hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full md:grid",
              "border border-fog bg-paper-2 text-ink shadow-[0_6px_24px_rgba(10,14,26,0.1)]",
              "transition-all duration-300 ease-house",
              "hover:border-mist hover:text-gold",
              "disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-fog disabled:hover:text-ink"
            )}
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>

          <div
            ref={scroller}
            onScroll={syncEdges}
            className={cn(
              // items-start: cards size to their own content instead of
              // stretching to the tallest card (which left dead space).
              "e3-scroll flex items-start gap-5 overflow-x-auto pb-5",
              // left/right padding aligns first card to the container edge
              "px-5 md:px-10",
              dragging ? "cursor-grabbing select-none" : "cursor-grab"
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
          >
            {testimonials.items.map((t) => (
              <figure
                key={t.name}
                /* PLACEHOLDER quote — replace at client handoff */
                className="e3-snap relative flex w-[85vw] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-stage-lg border border-fog bg-paper-2 p-6 shadow-[0_2px_12px_rgba(10,14,26,0.05)] sm:w-[380px] sm:max-w-none md:w-[360px] md:p-7"
              >
                {/* faint grid texture — E3 light-chapter card language */}
                <div
                  aria-hidden
                  className="e3-gridlines pointer-events-none absolute inset-0"
                />
                <div className="relative z-[1] flex flex-col">
                  {/* stars + quote glyph share one row to keep the card tight */}
                  <div className="flex items-start justify-between">
                    <StarRating />
                    <span
                      aria-hidden
                      className="-mt-1 font-mono text-[46px] leading-[0.5] text-gold/35"
                    >
                      &ldquo;
                    </span>
                  </div>
                  <blockquote className="mt-3">
                    <p className="text-[16.5px] italic leading-[1.55] text-ink md:text-[17px]">
                      {t.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-fog pt-4">
                    <p className="font-mono text-label uppercase tracking-label text-ink">
                      {t.name}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
                      {t.role} · {t.location}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
            <div aria-hidden className="w-1 shrink-0 md:w-10" />
          </div>
        </div>
      </Reveal>

      <Container>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
          Drag or swipe · {testimonials.items.length} field reports
        </p>
      </Container>
    </section>
  );
}
