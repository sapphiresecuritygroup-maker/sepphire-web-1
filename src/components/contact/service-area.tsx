import { Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  EyebrowPill,
  Hairline,
  Reveal,
  Section,
} from "@/components/primitives";
import { coverage } from "@/lib/contact-content";
import { site, telHref } from "@/lib/site";

/**
 * Section 02 of /contact — "Service Area". Light field chapter.
 *
 * The page's signature visual (approach A): a flat, stylized Connecticut
 * silhouette with a gold hub pulse at New Haven (the 203 area) and faint
 * coverage points across the state. The actual CT shape says "we are
 * physically here, serving you" — geography, not abstraction. The eight
 * counties are listed as a readable chip grid below the map, so the names
 * are never dependent on tiny in-map labels at mobile width.
 *
 * Gold is used only for the hub pulse and the Call button. The map itself
 * is neutral (Fog / Ink on Paper).
 */

/** Stylized Connecticut outline — straight MA border (top), RI (east), a
 *  wavy Long Island Sound coast, and the southwest Greenwich panhandle. */
const CT_PATH =
  "M 18 34 L 302 34 L 302 120 L 268 124 L 250 130 L 214 128 L 178 140 " +
  "L 150 138 L 120 150 L 108 150 L 104 178 L 66 178 L 62 146 L 44 140 " +
  "L 18 132 Z";

// Faint coverage points scattered across the state (decorative).
const COVERAGE_POINTS = [
  { x: 60, y: 66 },
  { x: 210, y: 62 },
  { x: 270, y: 70 },
  { x: 58, y: 108 },
  { x: 198, y: 112 },
  { x: 256, y: 106 },
  { x: 150, y: 78 },
];

// The gold hub — New Haven county.
const HUB = { x: 135, y: 108 };

function ConnecticutMap() {
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-auto w-full"
      role="img"
      aria-label="Map of Connecticut. Sapphire Security serves all eight counties statewide."
    >
      {/* county division hairlines — a faint 4x2 suggestion */}
      <g stroke="#dfe3ea" strokeWidth="1">
        <line x1="95" y1="34" x2="86" y2="170" />
        <line x1="162" y1="34" x2="156" y2="146" />
        <line x1="232" y1="34" x2="232" y2="128" />
        <line x1="22" y1="92" x2="298" y2="90" />
      </g>

      {/* CT silhouette */}
      <path
        d={CT_PATH}
        fill="#eef0f4"
        stroke="#c3c9d4"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* faint coverage points */}
      <g fill="#aab1bf">
        {COVERAGE_POINTS.map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="2.4" />
        ))}
      </g>

      {/* gold hub pulse — one animated expanding ring + two static rings */}
      <circle
        className="area-ping"
        cx={HUB.x}
        cy={HUB.y}
        r="20"
        fill="none"
        stroke="rgba(201,169,97,0.45)"
        strokeWidth="1.3"
      />
      <circle
        cx={HUB.x}
        cy={HUB.y}
        r="13"
        fill="none"
        stroke="rgba(201,169,97,0.4)"
        strokeWidth="1.2"
      />
      <circle
        cx={HUB.x}
        cy={HUB.y}
        r="7.5"
        fill="none"
        stroke="rgba(201,169,97,0.75)"
        strokeWidth="1.3"
      />
      <circle cx={HUB.x} cy={HUB.y} r="3.8" fill="#c9a961" />
    </svg>
  );
}

export function ServiceArea() {
  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-prose text-center">
            <div className="flex justify-center">
              <EyebrowPill tone="light" className="mb-6">
                {coverage.eyebrow}
              </EyebrowPill>
            </div>
            <h2 className="text-h2 text-ink text-balance">{coverage.title}</h2>
            <Hairline tone="gold" className="mx-auto mt-7" />
            <p className="mt-7 text-body-lg text-slate">{coverage.subtext}</p>
          </div>
        </Reveal>

        {/* the CT map */}
        <Reveal delay={0.08}>
          <div className="mx-auto mt-14 max-w-[640px] md:mt-20">
            <ConnecticutMap />
          </div>
        </Reveal>

        {/* the eight counties, as a readable chip grid */}
        <Reveal delay={0.12}>
          <div className="mx-auto mt-12 max-w-3xl border-t border-fog pt-10">
            <p className="text-center font-mono text-micro uppercase tracking-eyebrow text-mist">
              Eight counties · all of Connecticut
            </p>
            <ul className="mx-auto mt-7 grid max-w-xl grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4">
              {coverage.counties.map((county) => (
                <li
                  key={county}
                  className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-ink"
                >
                  <span
                    aria-hidden
                    className="h-[5px] w-[5px] flex-none rounded-full bg-gold"
                  />
                  {county}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-12 flex justify-center">
            <ButtonLink
              href={telHref}
              variant="gold"
              className="tabular-nums"
              aria-label={`Call Sapphire Security at ${site.phone.display}`}
              icon={<Phone className="h-[15px] w-[15px]" strokeWidth={2.4} />}
            >
              {coverage.ctaLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
