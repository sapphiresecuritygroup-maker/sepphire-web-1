import { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * E3 eyebrow pill. DESIGN.md "Eyebrow pill": mono 10px uppercase, gold dot,
 * faint border + fill, pill radius. Opens every section.
 *
 *   tone="dark"  — for the dark engineering chapter
 *   tone="light" — for the light field chapter (on-light variant)
 */
interface EyebrowPillProps {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function EyebrowPill({
  children,
  tone = "dark",
  className,
}: EyebrowPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-3 pr-3.5",
        "font-mono text-micro uppercase",
        tone === "dark"
          ? "border-white/10 bg-white/[0.025] text-mist"
          : "border-ink/[0.12] bg-ink/[0.02] text-slate",
        className
      )}
    >
      <span
        aria-hidden
        className="h-[5px] w-[5px] shrink-0 rounded-full bg-gold shadow-[0_0_8px_rgba(201,169,97,0.7)]"
      />
      {children}
    </span>
  );
}
