import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Hairline } from "./hairline";

/**
 * Editorial spec callout used in alternating two-column rows.
 *
 *   Oversized Fog ordinal (96-128px), uppercase micro label, gold hairline,
 *   bulleted scope items with a 16px Mist dash bullet.
 *
 * Featured variant (typically the Akuvox-emphasis section): gets a 1px gold
 * vertical rule on the left edge plus a small-caps gold badge above the
 * ordinal. The gold accent is exactly the "saffron seasoning" use DESIGN.md
 * endorses — sparing, intentional, never a button background.
 */
export interface ScopeCalloutData {
  number: string;
  label: string;
  items: string[];
}

interface ScopeCalloutProps {
  scope: ScopeCalloutData;
  /** When true, applies the gold-bordered featured treatment. */
  featured?: boolean;
  /** Badge text shown above the ordinal in featured mode. */
  badge?: string;
  className?: string;
}

export function ScopeCallout({
  scope,
  featured = false,
  badge = "Akuvox Certified Installer",
  className,
}: ScopeCalloutProps) {
  return (
    <div
      className={cn(
        featured
          ? "relative border-l border-gold pl-8 md:pl-10"
          : "border-t border-fog pt-12 md:pt-16",
        className
      )}
    >
      {featured ? (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
          {badge}
        </span>
      ) : null}

      <p
        aria-hidden
        className={cn(
          "font-semibold leading-none text-fog tabular-nums tracking-tight",
          "text-[96px] md:text-[128px]",
          featured && "mt-6"
        )}
      >
        {scope.number}
      </p>

      <p className="mt-8 text-micro uppercase tracking-eyebrow text-mist">
        {scope.label}
      </p>
      <Hairline tone="gold" className="mt-4" />

      <ul className="mt-8 space-y-4">
        {scope.items.map((line) => (
          <li key={line} className="flex gap-4 text-body text-ink">
            <span
              aria-hidden
              className="mt-3 inline-block h-px w-4 shrink-0 bg-mist"
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
