import { ArrowUpRight, Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  EyebrowPill,
  Reveal,
} from "@/components/primitives";
import { site, smsHref, telHref } from "@/lib/site";

/**
 * E3 final CTA — dark bookend. DESIGN.md: dark section, amber radial glow,
 * mono eyebrow pill, gold-span H2, gold + ghost button-in-button, mono phone
 * line. Shared across all pages; copy is passed in.
 */
interface FinalCtaProps {
  eyebrow: string;
  titleLead: string;
  titleGold: string;
  body: string;
  phoneLine: string;
}

export function FinalCta({
  eyebrow,
  titleLead,
  titleGold,
  body,
  phoneLine,
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-21 md:pb-33 md:pt-38">
      {/* amber glow, top-center */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 z-0 h-[700px] w-[1000px] -translate-x-1/2 -translate-y-[40%] blur-[10px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,97,0.1) 0%, transparent 62%)",
        }}
      />
      <Container className="relative z-[2]">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <EyebrowPill className="mb-8">{eyebrow}</EyebrowPill>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="max-w-[16ch] text-display-cta text-white text-balance">
              {titleLead} <span className="text-gold">{titleGold}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-[52ch] text-body-xl text-white/[0.65]">
              {body}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            {/* Phone tap-target. Whole readout is a tel: link so the
                entire block is a single big touch target on mobile.
                Gold-edged double bezel signals "primary action" the
                same way the principal credential plate does on /about. */}
            <a
              href={telHref}
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
              className={
                "group mt-10 block rounded-bezel border border-gold/45 " +
                "bg-[linear-gradient(155deg,rgba(201,169,97,0.12),transparent_62%)] " +
                "p-1.75 transition-[border-color,transform] duration-[400ms] " +
                "ease-house hover:border-gold/70 active:scale-[0.99] " +
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold " +
                "focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              }
            >
              <div className="rounded-core-lg border border-white/[0.06] bg-graphite/80 px-7 py-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] sm:px-9 sm:py-6">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold/85">
                    Tap to call
                  </span>
                  <span className="font-sans text-[34px] font-semibold leading-none tracking-tight tabular-nums text-white sm:text-[42px]">
                    {site.phone.display}
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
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
                variant="ghost"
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
          <Reveal delay={0.36}>
            <p className="mt-10 flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.1em] text-white/45">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#C9A961]"
              />
              {phoneLine}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
