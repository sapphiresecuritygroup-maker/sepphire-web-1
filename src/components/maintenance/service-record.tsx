import { Container, Reveal } from "@/components/primitives";
import { takeover } from "@/lib/maintenance-content";
import { SystemTakeoverViz } from "./system-takeover-viz";

/**
 * §6 — "The system someone else walked away from" · Service Record treatment.
 *
 * The /maintenance centerpiece. The gc-dossier-equivalent component.
 *
 * E3 DIFFERENTIATION (documented per the self-documentation pattern):
 *   Amber accent (#C0964A, warmer/oranger than gold), faint horizontal
 *   ledger-ruling texture, single hairline border + dashed ticket-perforation
 *   edge lines inset left and right + small ticket-corner ticks, a "Service
 *   Record · Case File" pill, and a slow-pulsing amber "Active" status dot.
 *   Visually distinct from /security (gold accent / double-bezel object) and
 *   /low-voltage (teal accent / blueprint grid). This section reads as a paper
 *   service ledger / case file, not an instrument bezel or a drafting sheet.
 *
 * The ledger ruling sits at low opacity on wide spacing so it reads as paper
 * grain, not graph paper. The §6 amber is used ONLY here, never in the page
 * chrome (hero, nav) where standard E3 gold rules.
 */
const AMBER = "#C0964A";
const AMBER_BRIGHT = "#D8AE63";

/* --- small ticket-corner tick (one per corner) --------------------------- */
function CornerTick({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const base = "pointer-events-none absolute h-2.5 w-2.5";
  const pos = {
    tl: "left-[-1px] top-[-1px] border-l border-t",
    tr: "right-[-1px] top-[-1px] border-r border-t",
    bl: "left-[-1px] bottom-[-1px] border-l border-b",
    br: "right-[-1px] bottom-[-1px] border-r border-b",
  }[position];
  return (
    <span
      aria-hidden
      className={`${base} ${pos}`}
      style={{ borderColor: "rgba(192,150,74,0.7)" }}
    />
  );
}

/* --- ledger / document ornament for the header pill ---------------------- */
function LedgerOrnament() {
  return (
    <svg
      viewBox="0 0 12 14"
      aria-hidden
      className="h-[12px] w-[11px]"
      fill="none"
      stroke={AMBER_BRIGHT}
      strokeWidth="1.2"
    >
      {/* a small document with ruled lines */}
      <path d="M2 1 H8 L10 3 V13 H2 Z" strokeLinejoin="round" />
      <path d="M4 6 H8 M4 8.5 H8 M4 11 H6.5" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceRecord() {
  return (
    <section
      id="service-record"
      className="scroll-mt-40 bg-ink pb-16 pt-4 md:pb-24 md:pt-10"
    >
      <Container>
        <Reveal>
          {/* outer position context for the corner ticks */}
          <div className="relative">
            <CornerTick position="tl" />
            <CornerTick position="tr" />
            <CornerTick position="bl" />
            <CornerTick position="br" />

            {/* the Service Record frame: single hairline border + faint
                horizontal ledger ruling */}
            <div
              className="relative overflow-hidden rounded-[3px] px-5 py-9 md:px-12 md:py-12"
              style={{
                border: "1px solid rgba(192,150,74,0.42)",
                backgroundColor: "#14110a",
                // faint horizontal ledger ruling — low opacity, wide spacing
                // so it reads as paper grain, not graph paper
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(192,150,74,0.05) 31px, rgba(192,150,74,0.05) 32px)",
              }}
            >
              {/* dashed ticket-perforation edge lines, inset left + right */}
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-2 top-2 left-2.5 w-px md:left-4"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(192,150,74,0.4) 0 5px, transparent 5px 10px)",
                }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-2 top-2 right-2.5 w-px md:right-4"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(192,150,74,0.4) 0 5px, transparent 5px 10px)",
                }}
              />

              {/* soft warm amber glow lifting the dark paper ground */}
              <div
                aria-hidden
                className="absolute -right-24 -top-24 h-[400px] w-[540px] blur-[18px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(192,150,74,0.12) 0%, transparent 66%)",
                }}
              />

              {/* "Active" status indicator, top-right corner */}
              <span className="absolute right-7 top-6 z-[3] flex items-center gap-1.5 md:right-9 md:top-8">
                <span
                  aria-hidden
                  className="status-pulse h-[7px] w-[7px] rounded-full"
                  style={{
                    backgroundColor: AMBER,
                    boxShadow: "0 0 8px rgba(192,150,74,0.8)",
                  }}
                />
                <span
                  className="font-mono text-[8.5px] uppercase tracking-[0.12em]"
                  style={{ color: "rgba(192,150,74,0.7)" }}
                >
                  {takeover.status}
                </span>
              </span>

              <div className="relative z-[2]">
                {/* Service Record · Case File header pill — larger than a
                    standard eyebrow, with a ledger/document ornament */}
                <span
                  className="inline-flex items-center gap-2.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] md:text-[12px]"
                  style={{
                    color: AMBER_BRIGHT,
                    border: "1px solid rgba(192,150,74,0.5)",
                    borderRadius: "2px",
                    backgroundColor: "rgba(192,150,74,0.07)",
                  }}
                >
                  <LedgerOrnament />
                  {takeover.pill}
                </span>

                <h2 className="mt-6 max-w-[22ch] text-h2 text-white text-balance">
                  {takeover.heading}
                </h2>
                <p className="mt-4 max-w-[50ch] text-body-lg text-white/[0.64]">
                  {takeover.sub}
                </p>

                {/* the body: narrative + the System Takeover visual */}
                <div className="mt-10 grid gap-9 md:mt-12 md:grid-cols-12 md:gap-12">
                  {/* narrative column */}
                  <div className="md:col-span-6">
                    <Reveal delay={0.06}>
                      <p
                        className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: "rgba(216,174,99,0.9)" }}
                      >
                        <span
                          aria-hidden
                          className="h-px w-5"
                          style={{
                            backgroundColor: "rgba(192,150,74,0.6)",
                          }}
                        />
                        Case notes
                      </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                      <p className="mt-4 max-w-[48ch] text-body text-white/[0.72]">
                        {takeover.narrative}
                      </p>
                    </Reveal>
                  </div>

                  {/* System Takeover visual column */}
                  <div className="md:col-span-6">
                    <Reveal delay={0.12}>
                      <div
                        className="rounded-[4px] p-3.5 md:p-4"
                        style={{
                          border: "1px solid rgba(192,150,74,0.22)",
                          backgroundColor: "rgba(192,150,74,0.03)",
                        }}
                      >
                        <SystemTakeoverViz />
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
