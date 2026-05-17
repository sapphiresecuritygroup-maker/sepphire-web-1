import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 section shell. DESIGN.md two-chapter model:
 *   ink   — dark engineering chapter (default)
 *   paper — light field chapter
 *
 * Default vertical rhythm is 84px mobile / 130px desktop. Sections with
 * special padding (hero, final CTA at 150px) override via className.
 */
type SectionBg = "ink" | "paper";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  bg?: SectionBg;
}

const bgClass: Record<SectionBg, string> = {
  ink: "bg-ink text-white",
  paper: "bg-paper text-ink",
};

export function Section({ bg = "ink", className, ...rest }: SectionProps) {
  return (
    <section
      className={cn("relative py-21 md:py-33", bgClass[bg], className)}
      {...rest}
    />
  );
}
