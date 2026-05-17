import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EyebrowPill } from "./eyebrow-pill";
import { Reveal } from "./reveal";

/**
 * E3 section heading. DESIGN.md: mono eyebrow pill + H2 (with one gold payoff
 * span) + optional deck paragraph.
 *
 *   split — renders the E3 `section-head-split` layout: title block on the
 *           left, deck on the right, bottom-aligned. Single column on mobile.
 *
 * Pass the gold payoff inside `title` as <span className="text-gold">…</span>.
 */
interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  deck?: string;
  tone?: "dark" | "light";
  split?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  deck,
  tone = "dark",
  split = false,
  className,
}: SectionHeadingProps) {
  const h2 = (
    <h2
      className={cn(
        "text-h2 text-balance max-w-[20ch]",
        tone === "dark" ? "text-white" : "text-ink"
      )}
    >
      {title}
    </h2>
  );

  const deckEl = deck ? (
    <p
      className={cn(
        "text-body-lg max-w-[46ch]",
        tone === "dark" ? "text-white/[0.62]" : "text-slate"
      )}
    >
      {deck}
    </p>
  ) : null;

  if (split) {
    return (
      <header
        className={cn(
          "grid items-end gap-5 md:grid-cols-[1.1fr_1fr] md:gap-16",
          className
        )}
      >
        <Reveal>
          <div>
            <EyebrowPill tone={tone} className="mb-6">
              {eyebrow}
            </EyebrowPill>
            {h2}
          </div>
        </Reveal>
        {deckEl ? <Reveal delay={0.08}>{deckEl}</Reveal> : null}
      </header>
    );
  }

  return (
    <header className={cn("max-w-[46ch]", className)}>
      <Reveal>
        <EyebrowPill tone={tone} className="mb-6">
          {eyebrow}
        </EyebrowPill>
        {h2}
        {deckEl ? <div className="mt-5">{deckEl}</div> : null}
      </Reveal>
    </header>
  );
}
