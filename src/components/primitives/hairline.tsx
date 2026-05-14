import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md hairline divider:
 *   40px wide, 1px gold, sits between the section title and intro paragraph.
 *   Color may also be Fog for full-section dividers (between sections).
 */
type HairlineTone = "gold" | "fog" | "ink" | "white";
type HairlineWidth = "short" | "full";

interface HairlineProps extends HTMLAttributes<HTMLDivElement> {
  tone?: HairlineTone;
  width?: HairlineWidth;
}

const toneClass: Record<HairlineTone, string> = {
  gold: "bg-gold",
  fog: "bg-fog",
  ink: "bg-ink",
  white: "bg-white/20",
};

const widthClass: Record<HairlineWidth, string> = {
  short: "w-12",
  full: "w-full",
};

export function Hairline({
  tone = "gold",
  width = "short",
  className,
  ...rest
}: HairlineProps) {
  return (
    <div
      aria-hidden
      className={cn("h-px", toneClass[tone], widthClass[width], className)}
      {...rest}
    />
  );
}
