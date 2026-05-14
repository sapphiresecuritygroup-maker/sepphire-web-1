import { Reveal } from "@/components/primitives";

/**
 * Full-width editorial pull-quote. Used standalone as a section by /about
 * (Section 3) and inline by Home's WhySapphire (between commitments 2 and 3).
 *
 * Pattern: top + bottom Fog hairline, font-serif italic, text-balance.
 * Optional attribution rendered as small-caps tracked micro-text below.
 */
interface PullQuoteFullProps {
  quote: string;
  attribution?: string;
  /** When true, omits the outer vertical margin (for inline use within a column). */
  inline?: boolean;
}

export function PullQuoteFull({
  quote,
  attribution,
  inline = false,
}: PullQuoteFullProps) {
  return (
    <Reveal>
      <blockquote
        className={
          inline
            ? "my-12 border-t border-b border-fog py-12 md:my-16 md:py-16"
            : "border-t border-b border-fog py-16 md:py-24"
        }
      >
        <p className="text-[28px] md:text-[36px] leading-tight font-serif italic text-ink text-balance">
          &ldquo;{quote}&rdquo;
        </p>
        {attribution ? (
          <p className="mt-8 text-micro uppercase tracking-eyebrow text-mist">
            {attribution}
          </p>
        ) : null}
      </blockquote>
    </Reveal>
  );
}
