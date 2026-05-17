import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink, Container, EyebrowPill, Reveal } from "@/components/primitives";
import { site, telHref } from "@/lib/site";

/**
 * E3 /security page hero — dark ink chapter opener.
 *
 * No photo. The backdrop is a faint isometric camera field-of-view motif
 * (drawn flat in SVG, large and low-opacity) plus a sapphire glow and the
 * global film grain. Content sits bottom-aligned like the home hero, with
 * `pt-28` clearing the floating glass nav.
 */
interface PageHeroProps {
  eyebrow: string;
  title: string;
  tagline: string;
  lead: string;
  ctaLabel: string;
}

/** Faint camera + FOV-cone backdrop motif. Purely decorative. */
function FovBackdrop() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient id="hero-cone" cx="50%" cy="4%" r="120%">
          <stop offset="0%" stopColor="rgba(201,169,97,0.30)" />
          <stop offset="58%" stopColor="rgba(201,169,97,0.11)" />
          <stop offset="100%" stopColor="rgba(201,169,97,0)" />
        </radialGradient>
      </defs>
      {/* three staggered FOV cones fanning from the top-right */}
      <g>
        <path
          d="M 1020 70 L 560 620 L 980 660 Z"
          fill="url(#hero-cone)"
          transform="rotate(6 1020 70)"
        />
        <path
          d="M 1020 70 L 720 640 L 1140 600 Z"
          fill="url(#hero-cone)"
          opacity="0.8"
          transform="rotate(-6 1020 70)"
        />
        <path
          d="M 1020 70 L 980 660 L 1200 480 Z"
          fill="url(#hero-cone)"
          opacity="0.6"
        />
      </g>
      {/* camera node + sweep arc */}
      <circle
        cx="1020"
        cy="70"
        r="26"
        fill="none"
        stroke="rgba(201,169,97,0.4)"
      />
      <circle cx="1020" cy="70" r="9" fill="rgba(226,201,136,0.6)" />
      <path
        d="M 940 70 A 80 80 0 0 1 1100 70"
        fill="none"
        stroke="rgba(201,169,97,0.3)"
        strokeWidth="1"
        strokeDasharray="4 7"
      />
      {/* mono coordinate ticks */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        letterSpacing="2"
        fill="rgba(255,255,255,0.07)"
      >
        <text x="80" y="120">N 41.3</text>
        <text x="80" y="600">W 73.0</text>
      </g>
    </svg>
  );
}

export function PageHero({
  eyebrow,
  title,
  tagline,
  lead,
  ctaLabel,
}: PageHeroProps) {
  // title is "Security that works at 2 a.m." — gold span on "2 a.m."
  const titleGold = "2 a.m.";
  const titleLead = title.replace(titleGold, "").trimEnd();

  return (
    <section className="relative flex min-h-[86dvh] flex-col justify-center overflow-hidden bg-ink pb-44 pt-32 md:min-h-[88dvh] md:pb-48 md:pt-40">
      {/* faint camera FOV backdrop */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-90">
        <FovBackdrop />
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
      {/* soft amber glow, top-right echoing the camera node */}
      <div
        aria-hidden
        className="absolute -right-32 -top-32 z-[1] h-[460px] w-[620px] blur-[18px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,97,0.1) 0%, transparent 64%)",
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

        <Reveal delay={0.14}>
          <p className="mt-6 font-mono text-[13px] uppercase tracking-[0.22em] text-gold">
            {tagline}
          </p>
        </Reveal>

        <div className="mt-9 grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
          <div className="hidden md:block" />
          <Reveal delay={0.2}>
            <div>
              <p className="mb-6 max-w-[42ch] text-body-lg text-white/[0.78]">
                {lead}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href={telHref}
                  variant="gold"
                  aria-label={`${ctaLabel} — call Sapphire Security`}
                  icon={
                    <ArrowRight
                      className="h-[15px] w-[15px]"
                      strokeWidth={2.4}
                    />
                  }
                >
                  {ctaLabel}
                </ButtonLink>
                <ButtonLink
                  href="#surveillance"
                  variant="ghost"
                  icon={
                    <ArrowRight
                      className="h-[15px] w-[15px]"
                      strokeWidth={2.4}
                    />
                  }
                >
                  See the four services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>

      </Container>

      <Container className="absolute inset-x-0 bottom-0 z-[5] pb-8">
        <Reveal delay={0.28}>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/[0.5]">
              {["Surveillance", "Intercoms", "Intrusion", "Access control"].map(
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
              <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={2.4} />
              <span className="tabular-nums">{site.phone.display}</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
