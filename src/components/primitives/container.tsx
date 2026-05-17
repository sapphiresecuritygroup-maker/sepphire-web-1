import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 container. DESIGN.md: max-width 1280px, padding 40px desktop / 20px mobile.
 *
 *   wide    — full 1280px (default)
 *   reading — 720px
 *   prose   — 52ch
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
        "mx-auto w-full px-5 md:px-10",
        widthClass[width],
        className
      )}
      {...rest}
    />
  );
}
