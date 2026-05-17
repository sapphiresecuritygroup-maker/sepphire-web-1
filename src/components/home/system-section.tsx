import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { system } from "@/lib/home-content";

/**
 * E3 System / Architecture section. The isometric exploded diagram of a real
 * install (cameras -> PoE -> NVR -> router -> cloud -> phone) inside a
 * double-bezel stage.
 *
 * Desktop renders the wide landscape isometric (DesktopDiagram). Mobile renders
 * the same 3D isometric cubes folded into a compact square (MobileDiagram) so
 * the nodes stay at a good size on a phone with no horizontal scrolling.
 */
const PULSE_EASE = "cubic-bezier(0.32,0.72,0,1)";
const STROKE = "rgba(255,255,255,0.5)";

/* ----------------------------------------------------------------------------
 * Mobile — same isometric cubes, folded into a compact square footprint.
 * -------------------------------------------------------------------------- */

function MobileDiagram() {
  // All nodes drawn at the desktop cube geometry, scaled to 0.85 and spaced
  // generously so the compact square reads clean, not crowded.
  const cams = [
    { tx: 20, label: "EAVE" },
    { tx: 91, label: "DRIVE" },
    { tx: 162, label: "ENTRY" },
    { tx: 233, label: "YARD" },
  ];
  return (
    <div className="md:hidden">
      <svg
        viewBox="0 -12 360 388"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <pattern
            id="isoGm"
            width="64"
            height="37"
            patternUnits="userSpaceOnUse"
            patternTransform="skewX(-30)"
          >
            <line x1="0" y1="0" x2="64" y2="0" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="0" y2="37" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="gGoldM" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2C988" />
            <stop offset="100%" stopColor="#A88B45" />
          </linearGradient>
        </defs>
        <rect x="0" y="-12" width="360" height="388" fill="url(#isoGm)" />

        {/* connections */}
        <g fill="none">
          {cams.map((c) => (
            <path
              key={c.label}
              d={`M ${c.tx + 25.5} 61 L 66 140`}
              stroke="rgba(201,169,97,0.4)"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
          ))}
          <path d="M 323 60 L 66 140" stroke="rgba(201,169,97,0.4)" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M 101 159 L 210 147" stroke="url(#gGoldM)" strokeWidth="3" />
          <path d="M 261 220 L 180 298" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" />
          <path d="M 152 334 L 112 333" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 209 334 L 296 324" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" strokeDasharray="3 3" />
        </g>

        {/* camera nodes */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1">
          {cams.map((c) => (
            <g key={c.label} transform={`translate(${c.tx},14) scale(0.85)`}>
              <polygon points="0,20 30,5 60,20 30,35" fill="#2a3142" stroke={STROKE} strokeWidth="0.8" />
              <polygon points="0,20 0,40 30,55 30,35" fill="#1c2230" stroke={STROKE} strokeWidth="0.8" />
              <polygon points="60,20 60,40 30,55 30,35" fill="#0a0e1a" stroke={STROKE} strokeWidth="0.8" />
              <circle cx="30" cy="20" r="3.5" fill="#E2C988" />
              <circle cx="30" cy="20" r="1.4" fill="#0a0e1a" />
              <text x="30" y="72" textAnchor="middle" fill="rgba(255,255,255,0.6)">
                {c.label}
              </text>
            </g>
          ))}
        </g>

        {/* intercom */}
        <g transform="translate(304,6) scale(0.85)" fontFamily="JetBrains Mono, monospace" fontSize="11">
          <polygon points="0,20 22,8 44,20 22,32" fill="#2a3142" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
          <polygon points="0,20 0,52 22,64 22,32" fill="#1c2230" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
          <polygon points="44,20 44,52 22,64 22,32" fill="#0a0e1a" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
          <text x="22" y="78" textAnchor="middle" fill="rgba(201,169,97,0.85)">
            INTERCOM
          </text>
        </g>

        {/* PoE switch */}
        <g transform="translate(30,140) scale(0.85)" fontFamily="JetBrains Mono, monospace" fontSize="11">
          <polygon points="0,22 42,0 84,22 42,44" fill="#3a4357" stroke="#C9A961" strokeWidth="1" />
          <polygon points="0,22 0,58 42,80 42,44" fill="#1c2230" stroke="#C9A961" strokeWidth="1" />
          <polygon points="84,22 84,58 42,80 42,44" fill="#10141e" stroke="#C9A961" strokeWidth="1" />
          <g fill="#E2C988">
            <rect x="13" y="20" width="4" height="3" transform="skewY(-27.5)" />
            <rect x="24" y="14" width="4" height="3" transform="skewY(-27.5)" />
            <rect x="35" y="8" width="4" height="3" transform="skewY(-27.5)" />
          </g>
          <text x="42" y="-9" textAnchor="middle" fill="#C9A961" letterSpacing="1">
            POE · 8CH
          </text>
        </g>

        {/* NVR */}
        <g transform="translate(210,128) scale(0.85)" fontFamily="JetBrains Mono, monospace">
          <polygon points="0,22 60,-10 120,22 60,54" fill="#4a5366" stroke="#C9A961" strokeWidth="1.3" />
          <polygon points="0,22 0,76 60,108 60,54" fill="#1c2230" stroke="#C9A961" strokeWidth="1.3" />
          <polygon points="120,22 120,76 60,108 60,54" fill="#0a0e1a" stroke="#C9A961" strokeWidth="1.3" />
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" fill="rgba(10,14,26,0.6)">
            <polygon points="68,32 116,8 116,20 68,44" />
            <polygon points="68,48 116,24 116,36 68,60" />
            <polygon points="68,64 116,40 116,52 68,76" />
          </g>
          <g fill="#E2C988">
            <circle cx="108" cy="16" r="1.6" />
            <circle cx="108" cy="32" r="1.6" />
            <circle cx="108" cy="48" r="1.6" />
          </g>
          <text x="60" y="-22" textAnchor="middle" fontSize="12" fontWeight="500" fill="#fff" letterSpacing="1.2">
            NVR · 16CH · 4K
          </text>
          <text x="60" y="-8" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.42)" letterSpacing="0.5">
            24TB · RAID 5
          </text>
        </g>

        {/* Router */}
        <g transform="translate(150,300) scale(0.85)" fontFamily="JetBrains Mono, monospace" fontSize="11">
          <polygon points="0,16 35,-2 70,16 35,34" fill="#3a4357" stroke={STROKE} strokeWidth="1" />
          <polygon points="0,16 0,48 35,66 35,34" fill="#1c2230" stroke={STROKE} strokeWidth="1" />
          <polygon points="70,16 70,48 35,66 35,34" fill="#10141e" stroke={STROKE} strokeWidth="1" />
          <g stroke="#fff" strokeWidth="0.8" fill="none" opacity="0.7">
            <path d="M 35 -10 Q 30 -16 25 -10" />
            <path d="M 35 -10 Q 26 -23 17 -10" />
            <path d="M 35 -10 Q 22 -30 9 -10" />
          </g>
          <circle cx="35" cy="-10" r="1.6" fill="#E2C988" />
          <text x="35" y="-34" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            ROUTER · 10G
          </text>
        </g>

        {/* Cloud */}
        <g transform="translate(30,318) scale(0.85)" fontFamily="JetBrains Mono, monospace" fontSize="11">
          <path
            d="M 20 32 Q 0 32 4 22 Q 4 10 18 10 Q 22 0 36 2 Q 50 -6 64 2 Q 80 0 84 14 Q 96 14 92 28 Q 92 36 80 36 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <text x="48" y="-8" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            CLOUD · TLS
          </text>
        </g>

        {/* App / phone */}
        <g transform="translate(296,292) scale(0.85)" fontFamily="JetBrains Mono, monospace" fontSize="11">
          <polygon points="0,8 26,-4 26,58 0,70" fill="#1c2230" stroke={STROKE} strokeWidth="1" />
          <polygon points="0,8 0,74 26,82 26,70" fill="#0a0e1a" stroke={STROKE} strokeWidth="1" />
          <g fill="#E2C988" opacity="0.75">
            <polygon points="4,18 12,15 12,22 4,25" />
            <polygon points="15,15 23,12 23,19 15,22" />
            <polygon points="4,29 12,26 12,33 4,36" />
            <polygon points="15,26 23,23 23,30 15,33" />
          </g>
          <text x="13" y="-9" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            APP
          </text>
        </g>

        {/* data pulses */}
        <circle
          data-pulse
          r="3.6"
          fill="#E2C988"
          style={{
            filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
            offsetPath: 'path("M 116 61 L 66 140 L 150 152 L 235 200 L 180 300 L 305 320")',
            animation: `pulse-travel 6.5s ${PULSE_EASE} infinite`,
          }}
        />
        <circle
          data-pulse
          r="3"
          fill="#E2C988"
          style={{
            filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
            offsetPath: 'path("M 258 61 L 66 140 L 150 152 L 235 200 L 180 300 L 112 330")',
            animation: `pulse-travel 6.5s ${PULSE_EASE} 3s infinite`,
          }}
        />
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Desktop — wide landscape isometric. viewBox cropped tight to content.
 * -------------------------------------------------------------------------- */

function DesktopDiagram() {
  return (
    <div className="mx-auto hidden max-w-[1080px] md:block">
      <svg
        viewBox="119 70 945 486"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <pattern
            id="isoG"
            width="64"
            height="37"
            patternUnits="userSpaceOnUse"
            patternTransform="skewX(-30)"
          >
            <line x1="0" y1="0" x2="64" y2="0" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="0" y2="37" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2C988" />
            <stop offset="100%" stopColor="#A88B45" />
          </linearGradient>
        </defs>
        <rect width="1200" height="560" fill="url(#isoG)" />

        {/* connections */}
        <g fill="none">
          <path d="M 175 120 L 340 245" stroke="rgba(201,169,97,0.45)" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M 175 215 L 340 258" stroke="rgba(201,169,97,0.45)" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M 175 310 L 340 272" stroke="rgba(201,169,97,0.45)" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M 175 405 L 340 285" stroke="rgba(201,169,97,0.45)" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M 175 500 L 340 300" stroke="rgba(201,169,97,0.35)" strokeWidth="1" strokeDasharray="3 4" />
          <path d="M 422 268 L 528 268" stroke="url(#gGold)" strokeWidth="2.4" />
          <path d="M 648 268 L 792 268" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" />
          <path d="M 862 268 L 1000 175" stroke="rgba(255,255,255,0.32)" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 862 268 L 1000 370" stroke="rgba(255,255,255,0.32)" strokeWidth="1" strokeDasharray="3 3" />
        </g>

        {/* camera nodes */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1">
          {[
            { t: "translate(135,100)", label: "CAM-01 · EAVE" },
            { t: "translate(135,195)", label: "CAM-02 · DRIVE" },
            { t: "translate(135,290)", label: "CAM-03 · ENTRY" },
            { t: "translate(135,385)", label: "CAM-04 · YARD" },
          ].map((cam) => (
            <g key={cam.label} transform={cam.t}>
              <polygon points="0,20 30,5 60,20 30,35" fill="#2a3142" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
              <polygon points="0,20 0,40 30,55 30,35" fill="#1c2230" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
              <polygon points="60,20 60,40 30,55 30,35" fill="#0a0e1a" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
              <circle cx="30" cy="20" r="3.5" fill="#E2C988" />
              <circle cx="30" cy="20" r="1.4" fill="#0a0e1a" />
              <text x="30" y="-8" textAnchor="middle" fill="rgba(255,255,255,0.65)">
                {cam.label}
              </text>
            </g>
          ))}
          {/* intercom */}
          <g transform="translate(143,478)">
            <polygon points="0,20 22,8 44,20 22,32" fill="#2a3142" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
            <polygon points="0,20 0,52 22,64 22,32" fill="#1c2230" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
            <polygon points="44,20 44,52 22,64 22,32" fill="#0a0e1a" stroke="rgba(201,169,97,0.7)" strokeWidth="0.8" />
            <text x="22" y="-8" textAnchor="middle" fill="rgba(201,169,97,0.85)">
              AKUVOX X933W
            </text>
          </g>
        </g>

        {/* PoE switch */}
        <g transform="translate(340,228)" fontFamily="JetBrains Mono, monospace" fontSize="9">
          <polygon points="0,22 42,0 84,22 42,44" fill="#3a4357" stroke="#C9A961" strokeWidth="1" />
          <polygon points="0,22 0,58 42,80 42,44" fill="#1c2230" stroke="#C9A961" strokeWidth="1" />
          <polygon points="84,22 84,58 42,80 42,44" fill="#10141e" stroke="#C9A961" strokeWidth="1" />
          <g fill="#E2C988">
            <rect x="13" y="20" width="4" height="3" transform="skewY(-27.5)" />
            <rect x="24" y="14" width="4" height="3" transform="skewY(-27.5)" />
            <rect x="35" y="8" width="4" height="3" transform="skewY(-27.5)" />
          </g>
          <text x="42" y="-9" textAnchor="middle" fill="#C9A961" letterSpacing="1">
            POE · 8CH
          </text>
        </g>

        {/* NVR */}
        <g transform="translate(528,212)" fontFamily="JetBrains Mono, monospace">
          <polygon points="0,22 60,-10 120,22 60,54" fill="#4a5366" stroke="#C9A961" strokeWidth="1.3" />
          <polygon points="0,22 0,76 60,108 60,54" fill="#1c2230" stroke="#C9A961" strokeWidth="1.3" />
          <polygon points="120,22 120,76 60,108 60,54" fill="#0a0e1a" stroke="#C9A961" strokeWidth="1.3" />
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" fill="rgba(10,14,26,0.6)">
            <polygon points="68,32 116,8 116,20 68,44" />
            <polygon points="68,48 116,24 116,36 68,60" />
            <polygon points="68,64 116,40 116,52 68,76" />
          </g>
          <g fill="#E2C988">
            <circle cx="108" cy="16" r="1.6" />
            <circle cx="108" cy="32" r="1.6" />
            <circle cx="108" cy="48" r="1.6" />
          </g>
          <text x="60" y="-20" textAnchor="middle" fontSize="10" fontWeight="500" fill="#fff" letterSpacing="1.5">
            NVR · 16CH · 4K
          </text>
          <text x="60" y="-7" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.42)" letterSpacing="0.5">
            24TB · RAID 5
          </text>
        </g>

        {/* Router */}
        <g transform="translate(792,232)" fontFamily="JetBrains Mono, monospace" fontSize="9">
          <polygon points="0,16 35,-2 70,16 35,34" fill="#3a4357" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          <polygon points="0,16 0,48 35,66 35,34" fill="#1c2230" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          <polygon points="70,16 70,48 35,66 35,34" fill="#10141e" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          <g stroke="#fff" strokeWidth="0.8" fill="none" opacity="0.7">
            <path d="M 35 -10 Q 30 -16 25 -10" />
            <path d="M 35 -10 Q 26 -23 17 -10" />
            <path d="M 35 -10 Q 22 -30 9 -10" />
          </g>
          <circle cx="35" cy="-10" r="1.6" fill="#E2C988" />
          <text x="35" y="-34" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            ROUTER · 10G
          </text>
        </g>

        {/* Cloud */}
        <g transform="translate(952,140)" fontFamily="JetBrains Mono, monospace" fontSize="9">
          <path
            d="M 20 32 Q 0 32 4 22 Q 4 10 18 10 Q 22 0 36 2 Q 50 -6 64 2 Q 80 0 84 14 Q 96 14 92 28 Q 92 36 80 36 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <text x="48" y="-8" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            CLOUD · TLS
          </text>
        </g>

        {/* Mobile */}
        <g transform="translate(978,330)" fontFamily="JetBrains Mono, monospace" fontSize="9">
          <polygon points="0,8 26,-4 26,58 0,70" fill="#1c2230" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          <polygon points="0,8 0,74 26,82 26,70" fill="#0a0e1a" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          <g fill="#E2C988" opacity="0.75">
            <polygon points="4,18 12,15 12,22 4,25" />
            <polygon points="15,15 23,12 23,19 15,22" />
            <polygon points="4,29 12,26 12,33 4,36" />
            <polygon points="15,26 23,23 23,30 15,33" />
          </g>
          <text x="13" y="-9" textAnchor="middle" fill="rgba(255,255,255,0.65)" letterSpacing="1">
            APP · iOS/AND
          </text>
        </g>

        {/* data pulses */}
        <circle
          data-pulse
          r="3.6"
          fill="#E2C988"
          style={{
            filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
            offsetPath: 'path("M 175 120 L 340 250 L 528 268 L 862 268 L 1000 370")',
            animation: `pulse-travel 6.5s ${PULSE_EASE} infinite`,
          }}
        />
        <circle
          data-pulse
          r="3.6"
          fill="#E2C988"
          style={{
            filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
            offsetPath: 'path("M 175 310 L 340 268 L 528 268 L 862 268 L 1000 175")',
            animation: `pulse-travel 6.5s ${PULSE_EASE} 2.2s infinite`,
          }}
        />
        <circle
          data-pulse
          r="3"
          fill="#E2C988"
          style={{
            filter: "drop-shadow(0 0 5px rgba(226,201,136,0.9))",
            offsetPath: 'path("M 528 268 L 862 268 L 1000 370")',
            animation: `pulse-travel 6.5s ${PULSE_EASE} 4.4s infinite`,
          }}
        />
      </svg>
    </div>
  );
}

export function SystemSection() {
  return (
    <section id="system" className="bg-ink py-21 md:pb-33 md:pt-38">
      <Container>
        <SectionHeading
          split
          eyebrow={system.eyebrow}
          title={
            <>
              {system.titleLead}{" "}
              <span className="text-gold">{system.titleGold}</span>
            </>
          }
          deck={system.deck}
          className="mb-16 md:mb-18"
        />

        <Reveal delay={0.16}>
          {/* Outer bezel */}
          <div className="rounded-bezel-xl border border-white/[0.07] bg-white/[0.025] p-2">
            {/* Inner core */}
            <div
              className="relative overflow-hidden rounded-stage-lg px-3 pb-6 pt-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] md:px-8 md:pb-8 md:pt-12"
              style={{
                background:
                  "radial-gradient(ellipse 70% 80% at 50% 45%, rgba(11,37,69,0.55) 0%, transparent 70%), #0C1120",
              }}
            >
              <div className="e3-dotgrid pointer-events-none absolute inset-0" />
              <span className="absolute left-5 top-4 z-[3] font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                <span className="text-gold">●</span> {system.stageTag}
              </span>

              <div className="relative z-[2] pt-3 md:pt-0">
                <MobileDiagram />
                <DesktopDiagram />
              </div>

              {/* legend */}
              <div className="relative z-[2] mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                <span className="flex items-center gap-2">
                  <i
                    className="inline-block h-0.5 w-4"
                    style={{
                      background:
                        "repeating-linear-gradient(to right,rgba(201,169,97,0.7) 0 4px,transparent 4px 8px)",
                    }}
                  />
                  PoE · Cat6a
                </span>
                <span className="flex items-center gap-2">
                  <i className="inline-block h-0.5 w-4 bg-gold" />
                  Fiber · 10G
                </span>
                <span className="flex items-center gap-2">
                  <i
                    className="inline-block h-0.5 w-4"
                    style={{
                      background:
                        "repeating-linear-gradient(to right,rgba(255,255,255,0.4) 0 2px,transparent 2px 5px)",
                    }}
                  />
                  Cloud · TLS 1.3
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
