import { Container, Reveal } from "@/components/primitives";
import { dossier, standards } from "@/lib/low-voltage-content";
import { PreWireGantt } from "./prewire-gantt";

/** Slightly lifted teal for header pill text — better contrast on navy. */
const TEAL_TEXT = "#7df0dd";

/**
 * §6 — "How We Work With The GC" · Engineering Blueprint Dossier.
 *
 * The /low-voltage centerpiece. Two blocks live inside one dossier frame:
 *   6A — Compliance standards (4-up grid)
 *   6B — Pre-Wire Workflow, rendered as the responsive Pre-Wire Timeline Gantt
 *
 * E3 DIFFERENTIATION (documented per the self-documentation pattern):
 *   teal blueprint grid + double hairline frame + monochromatic teal
 *   "APPROVED FOR CONSTRUCTION" stamp. NO gold, NO bezel — the bezel is
 *   /security's signature object, gold is /security's reserved accent. This
 *   section reads as a professional engineering document, visually distinct
 *   from /security. The grid hairlines sit at low opacity (~0.06) on generous
 *   spacing so it reads as a drafting sheet, not graph paper.
 */

/* --- "APPROVED FOR CONSTRUCTION" stamp — monochromatic teal, corner ------- */
function ApprovedStamp() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-3 top-3 select-none md:right-6 md:top-6"
      style={{ transform: "rotate(-12deg)" }}
    >
      <div
        className="relative px-2.5 py-1.5 text-center"
        style={{
          border: "1.5px solid rgba(94,234,212,0.42)",
          borderRadius: "3px",
          // faint inner double-line gives the stamp some character/texture
          boxShadow: "inset 0 0 0 2.5px rgba(94,234,212,0.1)",
        }}
      >
        <p
          className="font-mono text-[7.5px] font-semibold uppercase leading-[1.35] tracking-[0.12em] md:text-[8.5px]"
          style={{ color: "rgba(94,234,212,0.62)" }}
        >
          Approved
          <br />
          for
          <br />
          construction
        </p>
        {/* faint texture flecks so the stamp reads as ink, not a clean box */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(8,26,32,0.55) 0.6px, transparent 0.7px)",
            backgroundSize: "3px 3px",
            mixBlendMode: "overlay",
            borderRadius: "3px",
          }}
        />
      </div>
    </div>
  );
}

/* --- Section block tag (6A / 6B) ----------------------------------------- */
function BlockTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4]/[0.85]">
      <span
        aria-hidden
        className="h-px w-5"
        style={{ backgroundColor: "rgba(94,234,212,0.5)" }}
      />
      {children}
    </p>
  );
}

export function GcDossier() {
  return (
    <section
      id="gc-operations"
      className="scroll-mt-40 bg-ink pb-16 pt-4 md:pb-24 md:pt-10"
    >
      <Container>
        <Reveal>
          {/* outer hairline of the double frame */}
          <div
            className="rounded-[6px] p-[5px]"
            style={{ border: "1px solid rgba(94,234,212,0.3)" }}
          >
            {/* inner hairline + blueprint grid surface */}
            <div
              className="relative overflow-hidden rounded-[3px] px-5 py-9 md:px-10 md:py-12"
              style={{
                border: "1px solid rgba(94,234,212,0.28)",
                backgroundColor: "#081a20",
                // subtle teal blueprint grid — low opacity, generous spacing
                backgroundImage:
                  "linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            >
              {/* soft sapphire glow lifting the navy ground */}
              <div
                aria-hidden
                className="absolute -left-20 -top-24 h-[420px] w-[560px] blur-[16px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(36,74,128,0.28) 0%, transparent 68%)",
                }}
              />

              <ApprovedStamp />

              <div className="relative z-[2]">
                {/* dossier header pill — larger than a standard eyebrow */}
                <span
                  className="inline-flex items-center gap-2.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] md:text-[12px]"
                  style={{
                    color: TEAL_TEXT,
                    border: "1px solid rgba(94,234,212,0.5)",
                    borderRadius: "3px",
                    backgroundColor: "rgba(94,234,212,0.06)",
                  }}
                >
                  {/* rotated-square geometric ornament */}
                  <span
                    aria-hidden
                    className="inline-block h-[8px] w-[8px]"
                    style={{
                      border: "1.5px solid #5EEAD4",
                      transform: "rotate(45deg)",
                    }}
                  />
                  {dossier.pill}
                </span>

                <h2 className="mt-6 max-w-[20ch] text-h2 text-white text-balance">
                  {dossier.title}
                </h2>
                <p className="mt-4 max-w-[52ch] text-body-lg text-white/[0.62]">
                  {dossier.sub}
                </p>

                {/* --- 6A · Compliance standards --------------------------- */}
                <div className="mt-12 md:mt-14">
                  <Reveal>
                    <BlockTag>{dossier.standardsTag}</BlockTag>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {standards.map((s) => (
                        <li
                          key={s.number}
                          className="rounded-[4px] p-4"
                          style={{
                            border: "1px solid rgba(94,234,212,0.2)",
                            backgroundColor: "rgba(94,234,212,0.03)",
                          }}
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-[11px] tabular-nums text-[#5EEAD4]">
                              {s.number}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-white">
                              {s.title}
                            </span>
                          </div>
                          <p className="mt-2.5 text-body-xs leading-[1.6] text-white/[0.58]">
                            {s.body}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                {/* --- 6B · Pre-wire workflow (the Gantt) ------------------- */}
                <div className="mt-12 md:mt-16">
                  <Reveal>
                    <BlockTag>{dossier.workflowTag}</BlockTag>
                  </Reveal>
                  <Reveal delay={0.04}>
                    <p className="mt-3 max-w-[46ch] text-body-sm text-white/[0.6]">
                      Four phases, mapped onto the construction calendar.
                      Inspection-ready at every gate.
                    </p>
                  </Reveal>
                  <div className="mt-7">
                    <PreWireGantt />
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
