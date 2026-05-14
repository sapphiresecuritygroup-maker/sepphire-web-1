import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md "Section Headers Pattern":
 *   [EYEBROW LABEL — uppercase, 12-13px, Mist or Gold, weight 600, letter-spacing 0.08em]
 *   [Section Title — large, weight 600, Ink]
 *   [Hairline divider — 40px wide, 1px Gold]
 *   [Section intro — 20px Slate, max-w 65ch]
 *
 * Default tone is mist (neutral). Use tone="gold" sparingly — accent budget <2%.
 */
type EyebrowTone = "mist" | "gold" | "white";

interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  tone?: EyebrowTone;
}

const toneClass: Record<EyebrowTone, string> = {
  mist: "text-mist",
  gold: "text-gold",
  white: "text-white/70",
};

export function Eyebrow({ tone = "mist", className, ...rest }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-micro uppercase tabular-nums",
        toneClass[tone],
        className
      )}
      {...rest}
    />
  );
}
