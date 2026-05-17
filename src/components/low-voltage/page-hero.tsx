import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink, Container, EyebrowPill, Reveal } from "@/components/primitives";
import { site, telHref } from "@/lib/site";

/**
 * E3 /low-voltage page hero — dark ink chapter opener.
 *
 * E3 differentiation: the backdrop is a faint ISOMETRIC CABLE-RUN / PATHWAY
 * motif (J-hook risers + homerun drops), not /security's camera FOV cones.
 * The accent glow is sapphire (structural, shared); no gold in the backdrop
 * art. Composition mirrors /security's FIXED page hero: content vertically
 * centered, faint visible backdrop, bottom-pinned instrument strip, `pt`
 * clearing the floating glass nav.
 */
interface PageHeroProps {
  eyebrow: string;
  title: string;
  tagline: string;
  lead: string;
  ctaLabel: string;
}

/** Faint isometric cabling-pathway backdrop. Purely decorative. */
function PathwayBackdrop() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="lv-hero-run" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(94,234,212,0)" />
          <stop offset="50%" stopColor="rgba(94,234,212,0.5)" />
          <stop offset="100%" stopColor="rgba(94,234,212,0)" />
        </linearGradient>
      </defs>

      {/* isometric cable trays receding to the upper-right — three parallel
          pathways with J-hook tick supports along each run */}
      <g
        stroke="rgba(94,234,212,0.32)"
        strokeWidth="1.4"
        fill="none"
      >
        <path d="M -40 560 L 760 200" />
        <path d="M -40 640 L 820 256" />
        <path d="M 120 700 L 900 348" />
      </g>
      {/* J-hook support ticks straddling the runs */}
      <g stroke="rgba(94,234,212,0.26)" strokeWidth="1.2" fill="none">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 60 + i * 130;
          const y = 545 - i * 58;
          return (
            <path
              key={i}
              d={`M ${x - 14} ${y - 8} q 14 22 28 0`}
            />
          );
        })}
      </g>
      {/* a single highlighted homerun cable threading the trays */}
      <path
        d="M -40 600 L 780 228"
        stroke="url(#lv-hero-run)"
        strokeWidth="2.4"
        fill="none"
      />
      {/* MDF rack node at the convergence, upper-right */}
      <g transform="translate(880 230)">
        <rect
          x="0"
          y="0"
          width="74"
          height="104"
          rx="4"
          fill="rgba(12,17,32,0.6)"
          stroke="rgba(94,234,212,0.5)"
        />
        {[14, 30, 46, 62, 78].map((y) => (
          <line
            key={y}
            x1="11"
            y1={y}
            x2="63"
            y2={y}
            stroke="rgba(94,234,212,0.34)"
          />
        ))}
      </g>
      {/* mono coordinate ticks, very faint */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        letterSpacing="2"
        fill="rgba(255,255,255,0.06)"
      >
        <text x="80" y="120">PLENUM PATHWAY</text>
        <text x="80" y="600">CAT6A · OM4</text>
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
  // title is "Pre-wire that lands inspection-ready." — gold span on the payoff
  const titleGold = "inspection-ready.";
  const titleLead = title.replace(titleGold, "").trimEnd();

  return (
    <section className="relative flex min-h-[86dvh] flex-col justify-center overflow-hidden bg-ink pb-44 pt-32 md:min-h-[88dvh] md:pb-48 md:pt-40">
      {/* faint cabling-pathway backdrop */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-90">
        <PathwayBackdrop />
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
      {/* soft teal glow, top-right echoing the MDF convergence */}
      <div
        aria-hidden
        className="absolute -right-32 -top-32 z-[1] h-[460px] w-[620px] blur-[18px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(94,234,212,0.16) 0%, transparent 64%)",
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
                  href="#cabling"
                  variant="ghost"
                  icon={
                    <ArrowRight
                      className="h-[15px] w-[15px]"
                      strokeWidth={2.4}
                    />
                  }
                >
                  See the three services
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
              {["Structured cabling", "Network", "AV integration"].map(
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
