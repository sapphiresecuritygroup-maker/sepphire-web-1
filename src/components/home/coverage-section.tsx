import { Container, EyebrowPill, Reveal } from "@/components/primitives";
import { coverage } from "@/lib/home-content";

/**
 * E3 coverage section — light chapter. Two columns: numbered county list on
 * the left, isometric CT map SVG (in a light bezel shell) on the right.
 */
export function CoverageSection() {
  return (
    <section id="coverage" className="bg-paper pb-21 pt-10 text-ink md:pb-33">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.05fr] md:gap-20">
          {/* Left — copy + county list */}
          <Reveal>
            <div>
              <EyebrowPill tone="light" className="mb-6">
                {coverage.eyebrow}
              </EyebrowPill>
              <h2 className="max-w-[14ch] text-h2 text-ink text-balance">
                {coverage.titleLead}{" "}
                <span className="text-gold">{coverage.titleGold}</span>
              </h2>
              <p className="mb-9 mt-5 max-w-[42ch] text-body-lg text-slate">
                {coverage.deck}
              </p>
              {/* County tiles — a 2-up instrument grid. Compact cells read
                  better than sparse full-width rows on a narrow viewport. */}
              <div className="grid grid-cols-2 gap-2.5">
                {coverage.counties.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-core border border-fog bg-paper-2 px-3.5 py-3 transition-colors duration-300 ease-house hover:border-gold/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-gold">
                        {c.n}
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.1em] text-mist">
                        {c.meta}
                      </span>
                    </div>
                    <span className="mt-2 block text-[15px] font-semibold leading-tight text-ink">
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right — CT map */}
          <Reveal delay={0.1}>
            <div className="rounded-bezel-lg border border-fog bg-paper-2 p-2 shadow-[0_30px_60px_-25px_rgba(11,37,69,0.22),0_8px_20px_-12px_rgba(11,37,69,0.15)]">
              <div
                className="overflow-hidden rounded-stage p-6"
                style={{ background: "linear-gradient(160deg,#fbfcfd,#eef0f4)" }}
              >
                <svg
                  viewBox="0 0 480 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="block h-auto w-full"
                >
                  <defs>
                    <pattern id="ctG3" width="22" height="22" patternUnits="userSpaceOnUse">
                      <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(10,14,26,0.05)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="480" height="320" fill="url(#ctG3)" />
                  <path
                    d="M 56 70 L 420 70 L 420 210 L 380 228 L 320 238 L 280 248 L 220 248 L 180 266 L 120 256 L 80 238 L 56 196 Z"
                    fill="rgba(11,37,69,0.05)"
                    stroke="#0B2545"
                    strokeWidth="1.4"
                  />
                  <g stroke="rgba(10,14,26,0.22)" strokeWidth="0.5" strokeDasharray="2 3" fill="none">
                    <line x1="140" y1="70" x2="140" y2="256" />
                    <line x1="220" y1="70" x2="220" y2="248" />
                    <line x1="300" y1="70" x2="300" y2="243" />
                    <line x1="360" y1="70" x2="360" y2="228" />
                    <line x1="56" y1="158" x2="420" y2="158" />
                  </g>
                  <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" letterSpacing="0.5">
                    {[
                      { cx: 100, cy: 210, lx: 100, ly: 226, t: "FAIRFIELD" },
                      { cx: 178, cy: 120, lx: 178, ly: 108, t: "LITCHFIELD" },
                      { cx: 248, cy: 120, lx: 248, ly: 108, t: "HARTFORD" },
                      { cx: 178, cy: 200, lx: 178, ly: 216, t: "NEW HAVEN" },
                      { cx: 262, cy: 200, lx: 262, ly: 216, t: "MIDDLESEX" },
                      { cx: 332, cy: 195, lx: 332, ly: 211, t: "NEW LONDON" },
                      { cx: 330, cy: 115, lx: 330, ly: 103, t: "TOLLAND" },
                      { cx: 390, cy: 140, lx: 390, ly: 128, t: "WINDHAM" },
                    ].map((d) => (
                      <g key={d.t}>
                        <circle className="animate-map-ping" cx={d.cx} cy={d.cy} r="4.5" fill="#C9A961" />
                        <text x={d.lx} y={d.ly} textAnchor="middle" fill="#0A0E1A">
                          {d.t}
                        </text>
                      </g>
                    ))}
                  </g>
                  <g transform="translate(424,288)">
                    <circle r="13" fill="none" stroke="#0A0E1A" strokeWidth="0.5" />
                    <line x1="0" y1="-13" x2="0" y2="-6" stroke="#0A0E1A" strokeWidth="1" />
                    <text x="0" y="-17" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700" fill="#0A0E1A">
                      N
                    </text>
                  </g>
                  <g transform="translate(40,300)">
                    <line x1="0" y1="0" x2="56" y2="0" stroke="#0A0E1A" strokeWidth="0.6" />
                    <line x1="0" y1="-3" x2="0" y2="3" stroke="#0A0E1A" strokeWidth="0.6" />
                    <line x1="56" y1="-3" x2="56" y2="3" stroke="#0A0E1A" strokeWidth="0.6" />
                    <text x="28" y="13" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#5A6478">
                      20 MI
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
