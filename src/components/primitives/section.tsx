import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md section padding:
 *   Mobile  py-20  (80px)
 *   Tablet  py-24  (96px)
 *   Desktop py-32  (128px)
 *   Hero    py-32 mobile / py-48 desktop
 *
 * Backgrounds alternate ONLY between white (#FFFFFF) and paper (#F7F8FA).
 * Dark sections (ink) are reserved for Hero and Final CTA per DESIGN.md.
 */
type SectionBg = "white" | "paper" | "ink";
type SectionSize = "default" | "hero";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  bg?: SectionBg;
  size?: SectionSize;
}

const bgClass: Record<SectionBg, string> = {
  white: "bg-white text-ink",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-white",
};

const sizeClass: Record<SectionSize, string> = {
  default: "py-20 md:py-24 lg:py-32",
  hero: "py-32 md:py-40 lg:py-48",
};

export function Section({
  bg = "white",
  size = "default",
  className,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cn(bgClass[bg], sizeClass[size], className)}
      {...rest}
    />
  );
}
