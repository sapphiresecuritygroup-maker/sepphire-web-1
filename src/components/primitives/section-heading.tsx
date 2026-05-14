import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { Hairline } from "./hairline";

/**
 * DESIGN.md "Section Headers Pattern":
 *   [EYEBROW LABEL — uppercase, 12-13px, Mist or Gold, weight 600, letter-spacing 0.08em]
 *   [Section Title — large, weight 600, Ink]
 *   [Hairline divider — 40-48px wide, 1px Gold]
 *   [Section intro paragraph — 20px Slate, max-w 65ch]
 *
 * Always left-aligned. The container above controls horizontal position.
 */
interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  invert?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  invert = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-prose", className)}>
      {/* Section-break marker. A short Fog hairline sits above the eyebrow as
          the quiet "you're entering a new section" cue. Editorial "rule above
          the chapter title" pattern. Inverted on dark surfaces. */}
      <Hairline
        tone={invert ? "white" : "fog"}
        width="short"
        className="mb-12"
      />
      <Eyebrow tone={invert ? "white" : "mist"}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-6 text-h2-m md:text-h2 text-balance",
          invert ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      <Hairline tone="gold" className="mt-8" />
      {intro ? (
        <p
          className={cn(
            "mt-8 text-body-lg",
            invert ? "text-white/75" : "text-slate"
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
