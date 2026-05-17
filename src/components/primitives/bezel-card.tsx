import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 double-bezel card. DESIGN.md "Double-bezel card":
 *   outer bezel (7-8px padding, faint white fill + border, large radius)
 *   wrapping an inner core (darker fill, smaller radius, inset top highlight).
 *
 * This nested construction is what makes surfaces read as hardware, not flat
 * divs. Never ship a flat single-layer card in the dark chapter.
 *
 *   radius   — outer bezel radius preset (default "bezel" = 24px)
 *   hover    — when true, the card lifts + warms its border on hover
 *   coreClassName — overrides applied to the inner core (bg, padding, radius)
 */
interface BezelCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  radius?: "stage-lg" | "bezel" | "bezel-lg" | "bezel-xl";
  hover?: boolean;
  coreClassName?: string;
}

const outerRadius: Record<NonNullable<BezelCardProps["radius"]>, string> = {
  "stage-lg": "rounded-[21px]",
  bezel: "rounded-bezel",
  "bezel-lg": "rounded-bezel-lg",
  "bezel-xl": "rounded-bezel-xl",
};

const innerRadius: Record<NonNullable<BezelCardProps["radius"]>, string> = {
  "stage-lg": "rounded-core",
  bezel: "rounded-core-lg",
  "bezel-lg": "rounded-stage",
  "bezel-xl": "rounded-stage-lg",
};

export function BezelCard({
  children,
  radius = "bezel",
  hover = false,
  coreClassName,
  className,
  ...rest
}: BezelCardProps) {
  return (
    <div
      className={cn(
        "border border-white/[0.07] bg-white/[0.025] p-1.75",
        outerRadius[radius],
        hover &&
          "transition-[transform,border-color] duration-500 ease-house hover:-translate-y-1.5 hover:border-gold/35",
        className
      )}
      {...rest}
    >
      <div
        className={cn(
          "overflow-hidden bg-graphite shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]",
          innerRadius[radius],
          coreClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
