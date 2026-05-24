import { ArrowUpRight, Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  EyebrowPill,
  Reveal,
} from "@/components/primitives";
import { cn } from "@/lib/utils";
import { site, smsHref, telHref } from "@/lib/site";

/**
 * Mid-page conversion band. Sits between editorial sections to give the
 * reader a way to act without scrolling to the page bottom. Visually a
 * tighter cousin of FinalCta: same eyebrow + gold-payoff title + two
 * buttons, but ~40% shorter section height so it does not pre-empt the
 * page's actual close.
 *
 * Two tones to fit either chapter without breaking E3 rhythm:
 *   dark  — bg-ink with the amber radial glow. Default. Use in the dark
 *           engineering chapter (heroes, service stacks, dossiers).
 *   light — bg-paper with a subtle warm wash. Use in the light field
 *           chapter (proof / coverage / certifications / commitments).
 */
type MidPageCtaTone = "dark" | "light";

interface MidPageCtaProps {
  eyebrow: string;
  titleLead: string;
  titleGold: string;
  body: string;
  tone?: MidPageCtaTone;
}

export function MidPageCta({
  eyebrow,
  titleLead,
  titleGold,
  body,
  tone = "dark",
}: MidPageCtaProps) {
  const isDark = tone === "dark";

  return (
    <section
      className={cn(
        "relative overflow-hidden py-16 md:py-24",
        isDark ? "bg-ink text-white" : "bg-paper text-ink"
      )}
    >
      {/* Amber wash, top-center. Stronger on dark, faint on light. */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 z-0 h-[420px] w-[760px] -translate-x-1/2 -translate-y-[40%] blur-[10px]"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at center, rgba(201,169,97,0.10) 0%, transparent 62%)"
            : "radial-gradient(ellipse at center, rgba(201,169,97,0.18) 0%, transparent 62%)",
        }}
      />
      <Container className="relative z-[2]">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <EyebrowPill tone={isDark ? "dark" : "light"} className="mb-6">
              {eyebrow}
            </EyebrowPill>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className={cn(
                "text-h2-m md:text-h2 font-semibold leading-[1.1] tracking-tight text-balance max-w-[20ch]",
                isDark ? "text-white" : "text-ink"
              )}
            >
              {titleLead} <span className="text-gold">{titleGold}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p
              className={cn(
                "mt-5 max-w-[54ch] text-body-lg leading-[1.6]",
                isDark ? "text-white/[0.65]" : "text-ink/[0.65]"
              )}
            >
              {body}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              <ButtonLink
                href={telHref}
                variant="gold"
                className="tabular-nums"
                aria-label={`Call Sapphire Security at ${site.phone.display}`}
                icon={<Phone className="h-[15px] w-[15px]" strokeWidth={2.4} />}
              >
                Call {site.phone.display}
              </ButtonLink>
              <ButtonLink
                href={smsHref}
                variant={isDark ? "ghost" : "dark"}
                icon={
                  <ArrowUpRight
                    className="h-[15px] w-[15px]"
                    strokeWidth={2.4}
                  />
                }
              >
                Or text us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
