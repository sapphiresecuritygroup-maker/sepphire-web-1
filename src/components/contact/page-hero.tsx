import { ArrowUpRight, Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  EyebrowPill,
  Reveal,
} from "@/components/primitives";
import { site, smsHref, telHref } from "@/lib/site";

/**
 * E3 /contact page hero — dark ink chapter opener.
 *
 * E3 differentiation: the backdrop is a faint CT SIGNAL-FIELD motif — a
 * stylized Connecticut silhouette with concentric signal rings radiating
 * from a gold hub. Not /security's camera FOV cones, /low-voltage's cabling,
 * /maintenance's diagnostic waveform, or /about's credential seal. It shares
 * the CT-silhouette language with the Service Area map below, so the hero
 * and the map read as one motif.
 *
 * Accent discipline: /contact introduces NO new color. The page backbone is
 * neutral Ink/Paper; gold appears only as deliberate accents (here, the
 * "solid." span and the primary Call button). Composition mirrors the other
 * page heroes: content vertically centered, a visible backdrop, a bottom-
 * pinned instrument strip, `pt` clearing the floating glass nav.
 *
 * Clean opener: the hero carries one primary Call CTA + a ghost Text. The
 * full Call / Text / Email channel set lives in the section below.
 */
interface ContactHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
}

/** Faint CT signal-field backdrop. Purely decorative. */
function SignalFieldBackdrop() {
  // Stylized Connecticut outline (straight MA border on top, RI on the east,
  // a wavy Long Island Sound coast, and the southwest Greenwich panhandle).
  const ct =
    "M 18 34 L 302 34 L 302 120 L 268 124 L 250 130 L 214 128 L 178 140 " +
    "L 150 138 L 120 150 L 108 150 L 104 178 L 66 178 L 62 146 L 44 140 " +
    "L 18 132 Z";

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      {/* faint baseline rules carrying the field so there is no dead void */}
      <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
        <line x1="0" y1="180" x2="1200" y2="180" />
        <line x1="0" y1="350" x2="1200" y2="350" />
        <line x1="0" y1="520" x2="1200" y2="520" />
      </g>

      {/* concentric signal rings radiating from the hub */}
      <g fill="none" stroke="rgba(201,169,97,0.14)" strokeWidth="1.2">
        <circle cx="812" cy="372" r="78" />
        <circle cx="812" cy="372" r="150" />
        <circle cx="812" cy="372" r="232" />
        <circle cx="812" cy="372" r="320" />
      </g>

      {/* stylized Connecticut silhouette, scaled into the right field */}
      <g transform="translate(626 226) scale(1.46)">
        <path
          d={ct}
          fill="rgba(201,169,97,0.05)"
          stroke="rgba(201,169,97,0.32)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>

      {/* gold hub at New Haven county — the (203) area */}
      <circle
        cx="812"
        cy="372"
        r="11"
        fill="none"
        stroke="rgba(201,169,97,0.55)"
        strokeWidth="1.4"
      />
      <circle cx="812" cy="372" r="4" fill="rgba(226,201,136,0.95)" />

      {/* mono field labels, very faint */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        letterSpacing="2"
        fill="rgba(255,255,255,0.07)"
      >
        <text x="40" y="170">SERVICE AREA · ALL OF CONNECTICUT</text>
        <text x="40" y="534">8 COUNTIES · ONE NUMBER · 24/7</text>
      </g>
    </svg>
  );
}

export function ContactHero({ eyebrow, title, lead }: ContactHeroProps) {
  // title is "Let's build something solid." — gold span on the payoff.
  const titleGold = "solid.";
  const titleLead = title.replace(titleGold, "").trimEnd();

  return (
    <section className="relative flex min-h-[86dvh] flex-col justify-center overflow-hidden bg-ink pb-44 pt-32 md:min-h-[88dvh] md:pb-48 md:pt-40">
      {/* CT signal-field backdrop — visible, present from the start */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-100">
        <SignalFieldBackdrop />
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
      {/* soft gold glow, top-right behind the signal hub */}
      <div
        aria-hidden
        className="absolute -right-24 -top-20 z-[1] h-[480px] w-[640px] blur-[18px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,97,0.11) 0%, transparent 64%)",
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
          <p className="mt-7 max-w-[44ch] text-body-lg text-white/[0.78]">
            {lead}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={2.4} />
              }
            >
              Text us instead
            </ButtonLink>
          </div>
        </Reveal>
      </Container>

      <Container className="absolute inset-x-0 bottom-0 z-[5] pb-8">
        <Reveal delay={0.32}>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-wrap gap-x-7 gap-y-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/[0.5]">
              {["24/7 response", "No contact forms", "All of Connecticut"].map(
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
