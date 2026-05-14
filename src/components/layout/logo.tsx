import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Sapphire wordmark. Text-only — no icon. The "S—" prefix is a 12px hairline
 * that gives the mark its identity without leaning on a generic shield/lock icon.
 *
 * Light variant for white/paper headers, dark variant for Ink hero / footer.
 */
type LogoTone = "light" | "dark";

interface LogoProps {
  tone?: LogoTone;
  className?: string;
}

const toneClass: Record<LogoTone, { word: string; mark: string }> = {
  light: { word: "text-ink", mark: "bg-ink" },
  dark: { word: "text-white", mark: "bg-white" },
};

export function Logo({ tone = "light", className }: LogoProps) {
  const c = toneClass[tone];
  return (
    <Link
      href="/"
      aria-label="Sapphire Security — home"
      className={cn("inline-flex items-center gap-3", className)}
    >
      <span aria-hidden className={cn("h-px w-6", c.mark)} />
      <span
        className={cn(
          "text-[15px] font-semibold tracking-tight",
          c.word
        )}
      >
        Sapphire
        <span className="text-mist font-normal"> / Security</span>
      </span>
    </Link>
  );
}
