import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink, Container, EyebrowPill, Reveal } from "@/components/primitives";
import { site, telHref } from "@/lib/site";

/**
 * E3 /maintenance page hero — dark ink chapter opener.
 *
 * E3 differentiation: the backdrop is a faint DIAGNOSTIC-SIGNAL motif (a
 * system-health waveform / pulse line crossing the frame, with a sampling
 * baseline and reading ticks), not /security's camera FOV cones and not
 * /low-voltage's isometric cabling pathway. The accent glow is sapphire
 * (structural, shared); only standard E3 gold seasons the hero, like the
 * other pages' heroes. The §6 amber accent is NOT used here.
 *
 * Composition mirrors /low-voltage's FIXED page hero: content vertically
 * centered, a VISIBLE (not faint) backdrop so there is no dead void,
 * bottom-pinned instrument strip, `pt` clearing the floating glass nav.
 */
interface PageHeroProps {
  eyebrow: string;
  title: string;
  tagline: string;
  lead: string;
  ctaLabel: string;
}

/** Faint diagnostic-signal / system-health waveform backdrop. Decorative.
 *  The amber trace sits in the LOWER portion of the frame so it never
 *  collides with the centered headline; faint monitor rules carry the
 *  upper field so there is no dead void. */
function DiagnosticBackdrop() {
  // A health-monitor trace: steady baseline low in the frame with a
  // diagnostic spike cluster. Reads as "we watch the signal", distinct
  // from /security's cones and /low-voltage's cabling trays.
  const trace =
    "M -40 560 L 180 560 L 220 560 L 250 484 L 284 620 L 320 560 L 500 560 " +
    "L 540 560 L 574 468 L 606 560 L 780 560 L 860 560 L 896 510 L 932 560 " +
    "L 1240 560";

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="mt-hero-trace" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(201,169,97,0)" />
          <stop offset="44%" stopColor="rgba(201,169,97,0.55)" />
          <stop offset="58%" stopColor="rgba(226,201,136,0.85)" />
          <stop offset="72%" stopColor="rgba(201,169,97,0.55)" />
          <stop offset="100%" stopColor="rgba(201,169,97,0)" />
        </linearGradient>
      </defs>

      {/* monitor rules — faint, full height, carry the upper field */}
      <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
        <line x1="0" y1="150" x2="1200" y2="150" />
        <line x1="0" y1="300" x2="1200" y2="300" />
        <line x1="0" y1="470" x2="1200" y2="470" />
        <line x1="0" y1="560" x2="1200" y2="560" />
        <line x1="0" y1="650" x2="1200" y2="650" />
      </g>

      {/* reading ticks along the trace baseline */}
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="1.2">
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 30 + i * 50;
          return <line key={i} x1={x} y1="554" x2={x} y2="566" />;
        })}
      </g>

      {/* the diagnostic trace, drawn twice — a soft wide stroke under a crisp
          gradient stroke, so the spikes read as a live monitored signal */}
      <path
        d={trace}
        fill="none"
        stroke="rgba(201,169,97,0.16)"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={trace}
        fill="none"
        stroke="url(#mt-hero-trace)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* sample-point reading node at the diagnostic peak */}
      <circle
        cx="574"
        cy="468"
        r="5.5"
        fill="#0C1120"
        stroke="rgba(226,201,136,0.85)"
        strokeWidth="1.6"
      />
      <circle cx="574" cy="468" r="2" fill="rgba(226,201,136,0.95)" />

      {/* mono instrument labels, very faint */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        letterSpacing="2"
        fill="rgba(255,255,255,0.07)"
      >
        <text x="34" y="140">SYSTEM HEALTH · LIVE</text>
        <text x="34" y="678">SIGNAL TRACE · CONTINUOUS MONITOR</text>
      </g>
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.5"
        fill="rgba(201,169,97,0.34)"
      >
        <text x="590" y="462">FAULT SAMPLED</text>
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
  // title is "Repair, retrofit, keep it running." — gold span on the payoff
  const titleGold = "keep it running.";
  const titleLead = title.replace(titleGold, "").trimEnd();

  return (
    <section className="relative flex min-h-[86dvh] flex-col justify-center overflow-hidden bg-ink pb-44 pt-32 md:min-h-[88dvh] md:pb-48 md:pt-40">
      {/* diagnostic-signal backdrop — visible, present from the start */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-100">
        <DiagnosticBackdrop />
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
      {/* soft gold glow, top-right echoing the diagnostic peak */}
      <div
        aria-hidden
        className="absolute -right-32 -top-24 z-[1] h-[440px] w-[600px] blur-[18px]"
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
                  href="#repair"
                  variant="ghost"
                  icon={
                    <ArrowRight
                      className="h-[15px] w-[15px]"
                      strokeWidth={2.4}
                    />
                  }
                >
                  See how we keep systems running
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
              {["Repair", "Retrofit", "Maintenance plans"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-[5px] w-[5px] rounded-full bg-gold"
                  />
                  {item}
                </span>
              ))}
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
