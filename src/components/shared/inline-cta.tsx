import { Phone } from "lucide-react";
import { ButtonLink, Container, Reveal } from "@/components/primitives";
import { cn } from "@/lib/utils";
import { site, telHref } from "@/lib/site";

/**
 * Inline CTA strip. A single-line gold-pill call-to-action that sits
 * between editorial sections without breaking the chapter feel. Lighter
 * than MidPageCta — one line of hook copy on the left, one gold pill on
 * the right, hairlines top and bottom.
 *
 * Two tones to match the surrounding chapter:
 *   dark  — for sections inside the dark engineering chapter (bg-ink)
 *   light — for sections inside the light field chapter (bg-paper)
 *
 * Always wires to tel: (the strongest channel per CLAUDE.md). For more
 * involved offers use MidPageCta, which carries both Call and Text.
 */
type InlineCtaTone = "dark" | "light";

interface InlineCtaProps {
  hook: string;
  tone: InlineCtaTone;
  ctaLabel?: string;
}

export function InlineCta({
  hook,
  tone,
  ctaLabel = `Call ${site.phone.display}`,
}: InlineCtaProps) {
  const isDark = tone === "dark";

  return (
    <section
      className={cn(
        "relative",
        isDark ? "bg-ink text-white" : "bg-paper text-ink"
      )}
    >
      <Container>
        <Reveal>
          <div
            className={cn(
              "flex flex-col items-start gap-5 border-y py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:py-8",
              isDark ? "border-white/[0.08]" : "border-ink/[0.08]"
            )}
          >
            <p
              className={cn(
                "text-body-lg font-medium leading-[1.35] tracking-tight max-w-[42ch]",
                isDark ? "text-white" : "text-ink"
              )}
            >
              {hook}
            </p>
            <ButtonLink
              href={telHref}
              variant="gold"
              className="shrink-0 tabular-nums"
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
              icon={<Phone className="h-[15px] w-[15px]" strokeWidth={2.4} />}
            >
              {ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
