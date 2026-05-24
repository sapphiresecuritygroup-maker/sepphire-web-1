import { ArrowUpRight, Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  EyebrowPill,
  Reveal,
} from "@/components/primitives";
import { site, smsHref, telHref } from "@/lib/site";

/**
 * E3 /about page hero — dark ink chapter opener.
 *
 * E3 differentiation: the backdrop is a faint CREDENTIAL SEAL motif (a
 * concentric, tick-ruled medallion with a center star and an engraved
 * "EST. 2016"), not /security's camera FOV cones, /low-voltage's isometric
 * cabling, or /maintenance's diagnostic waveform. /about is the credentials
 * page, so its art is the seal a credential is stamped with.
 *
 * The accent is standard E3 gold (no new accent — /about reinforces the gold
 * = certified system rather than introducing its own). Composition mirrors
 * the other page heroes: content vertically centered, a visible (not faint-
 * to-void) backdrop, a bottom-pinned instrument strip, `pt` clearing the
 * floating glass nav. No tagline and no hero CTA: /about lets the page tell
 * the story; the CTA lives in the final section.
 */
interface AboutHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  /**
   * Optional above-fold CTAs. Per the original /about composition the page
   * deliberately omitted a hero CTA so the page could read as a story; the
   * client has since asked for stronger drive-to-action site-wide, so when
   * these props are passed the hero renders Call + text buttons below the
   * lead. Leave undefined to preserve the original CTA-free hero.
   */
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
}

/** Faint engraved credential-seal backdrop. Purely decorative. */
function SealBackdrop() {
  // Radial tick ruling around the seal — drawn as short lines at each angle.
  const ticks = Array.from({ length: 60 }).map((_, i) => {
    const a = (i / 60) * Math.PI * 2;
    const inner = i % 5 === 0 ? 150 : 159;
    const outer = 168;
    return {
      x1: 840 + Math.cos(a) * inner,
      y1: 350 + Math.sin(a) * inner,
      x2: 840 + Math.cos(a) * outer,
      y2: 350 + Math.sin(a) * outer,
      key: i,
    };
  });

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient id="ab-hero-seal" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="rgba(201,169,97,0.16)" />
          <stop offset="70%" stopColor="rgba(201,169,97,0.05)" />
          <stop offset="100%" stopColor="rgba(201,169,97,0)" />
        </radialGradient>
      </defs>

      {/* faint baseline rules carrying the field so there is no dead void */}
      <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
        <line x1="0" y1="170" x2="1200" y2="170" />
        <line x1="0" y1="350" x2="1200" y2="350" />
        <line x1="0" y1="530" x2="1200" y2="530" />
      </g>

      {/* the credential seal — concentric, tick-ruled medallion, right field */}
      <circle cx="840" cy="350" r="225" fill="url(#ab-hero-seal)" />
      <g fill="none" stroke="rgba(201,169,97,0.22)">
        <circle cx="840" cy="350" r="186" strokeWidth="1.4" />
        <circle cx="840" cy="350" r="146" strokeWidth="1" />
        <circle cx="840" cy="350" r="96" strokeWidth="1" />
      </g>
      {/* radial tick ruling */}
      <g stroke="rgba(201,169,97,0.28)" strokeWidth="1.2">
        {ticks.map((t) => (
          <line key={t.key} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
        ))}
      </g>
      {/* center star — echo of the Akuvox "Certified Installer" mark */}
      <path
        d="M 840 296 l 14 40 l 42 2 l -33 27 l 12 41 l -37 -24 l -37 24 l 12 -41 l -33 -27 l 42 -2 Z"
        fill="none"
        stroke="rgba(226,201,136,0.6)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* engraved EST. 2016, curved feel via letter-spacing, inside the seal */}
      <text
        x="840"
        y="436"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="15"
        letterSpacing="6"
        fill="rgba(201,169,97,0.5)"
      >
        EST. 2016
      </text>

      {/* mono field labels, very faint */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        letterSpacing="2"
        fill="rgba(255,255,255,0.07)"
      >
        <text x="40" y="160">OWNER-LED · CONNECTICUT</text>
        <text x="40" y="544">CERTIFIED CREDENTIALS · ON RECORD</text>
      </g>
    </svg>
  );
}

export function AboutHero({
  eyebrow,
  title,
  lead,
  primaryCtaLabel,
  secondaryCtaLabel,
}: AboutHeroProps) {
  // title is "The work behind the badge." — gold span on the payoff.
  const titleGold = "the badge.";
  const titleLead = title.replace(titleGold, "").trimEnd();

  return (
    <section className="relative flex min-h-[86dvh] flex-col justify-center overflow-hidden bg-ink pb-44 pt-32 md:min-h-[88dvh] md:pb-48 md:pt-40">
      {/* credential-seal backdrop — visible, present from the start */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-100">
        <SealBackdrop />
      </div>

      {/* sapphire glow, bottom-left */}
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 z-[1] h-[600px] w-[900px] blur-[20px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(36,74,128,0.32) 0%, transparent 65%)",
        }}
      />
      {/* soft gold glow, top-right behind the seal */}
      <div
        aria-hidden
        className="absolute -right-24 -top-20 z-[1] h-[480px] w-[640px] blur-[18px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,97,0.12) 0%, transparent 64%)",
        }}
      />
      {/* bottom-anchored fade for clean section join */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-[1] h-48"
        style={{
          background: "linear-gradient(180deg, transparent, #080B14)",
        }}
      />

      <Container className="relative z-[5]">
        <Reveal>
          <EyebrowPill className="mb-7">{eyebrow}</EyebrowPill>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-[15ch] text-display text-white text-balance">
            {titleLead} <span className="text-gold">{titleGold}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 max-w-[46ch] text-body-lg text-white/[0.78]">
            {lead}
          </p>
        </Reveal>

        {primaryCtaLabel ? (
          <Reveal delay={0.22}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href={telHref}
                variant="gold"
                className="tabular-nums"
                aria-label={`Call Sapphire Security at ${site.phone.display}`}
                icon={<Phone className="h-[15px] w-[15px]" strokeWidth={2.4} />}
              >
                {primaryCtaLabel}
              </ButtonLink>
              {secondaryCtaLabel ? (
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
                  {secondaryCtaLabel}
                </ButtonLink>
              ) : null}
            </div>
          </Reveal>
        ) : null}
      </Container>

      <Container className="absolute inset-x-0 bottom-0 z-[5] pb-8">
        <Reveal delay={0.24}>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/[0.5]">
              {["Owner-led", "Akuvox certified", "All of Connecticut"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="h-[5px] w-[5px] rounded-full bg-gold"
                    />
                    {item}
                  </span>
                )
              )}
            </div>
            <a
              href={telHref}
              className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-white/45 transition-colors duration-300 ease-house hover:text-white"
            >
              <Phone className="h-[13px] w-[13px]" strokeWidth={2.2} />
              <span className="tabular-nums">{site.phone.display}</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
