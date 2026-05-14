import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md content widths:
 *   wide grid:  max-w-content (1280px)
 *   reading:    max-w-reading (720px)
 *   prose:      max-w-prose   (65ch)
 *
 * Horizontal padding scales: 24 mobile → 32 md → 48 lg.
 */
type ContainerWidth = "wide" | "reading" | "prose";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: ContainerWidth;
}

const widthClass: Record<ContainerWidth, string> = {
  wide: "max-w-content",
  reading: "max-w-reading",
  prose: "max-w-prose",
};

export function Container({ width = "wide", className, ...rest }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-8 lg:px-12",
        widthClass[width],
        className
      )}
      {...rest}
    />
  );
}
