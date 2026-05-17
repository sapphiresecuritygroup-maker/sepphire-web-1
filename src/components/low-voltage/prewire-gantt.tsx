import { workflow, constructionAxis } from "@/lib/low-voltage-content";
import { Reveal } from "@/components/primitives";

/**
 * Pre-Wire Timeline Gantt — §6B, the hero element of the GC Dossier.
 *
 * ONE responsive component, two viewport-optimized layouts off the SAME
 * 4-phase `workflow` data (wireframe recommendation: Approach B on mobile,
 * Approach A on desktop).
 *
 *  - Mobile (<md): a VERTICAL MILESTONE SPINE. Four phase stations down a teal
 *    rail. Built in flowing HTML, not SVG, so the description lines wrap and
 *    stay fully readable at 375px — the hardest case. The rail + numbered
 *    node sit in a fixed 44px gutter; the title and one-line detail occupy
 *    the remaining flexible column.
 *
 *  - Desktop (md+): a HORIZONTAL GANTT. A construction axis (Frame · Rough-in
 *    · Drywall · Finish · Close) with Sapphire's four phase-bars positioned
 *    onto where they fall, using each phase's `axisStart` / `axisSpan`
 *    percentages from the content file.
 *
 * E3 differentiation: teal accent throughout, no gold, no bezel — consistent
 * with the rest of the /low-voltage dossier and visually distinct from
 * /security.
 */

const TEAL = "#5EEAD4";

/* --- Mobile: vertical milestone spine ------------------------------------ */
function MobileSpine() {
  return (
    <ol className="md:hidden">
      {workflow.map((w, i) => {
        const last = i === workflow.length - 1;
        return (
          <li key={w.station} className="relative flex gap-3.5 pb-7 last:pb-0">
            {/* rail gutter — fixed width so text never gets squeezed */}
            <div className="relative flex w-7 shrink-0 justify-center">
              {/* connecting rail segment (dashed teal), hidden on last */}
              {!last ? (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-7 h-[calc(100%-1.75rem)] w-px -translate-x-1/2"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, rgba(94,234,212,0.5) 0 4px, transparent 4px 8px)",
                  }}
                />
              ) : null}
              {/* numbered station node */}
              <span
                className="relative z-[2] grid h-7 w-7 place-items-center rounded-full border font-mono text-[11px] tabular-nums"
                style={{
                  borderColor: "rgba(94,234,212,0.6)",
                  backgroundColor: "#081a20",
                  color: TEAL,
                }}
              >
                {i + 1}
              </span>
            </div>
            {/* flexible text column */}
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5EEAD4]">
                Phase {String(i + 1).padStart(2, "0")}
              </p>
              <h4 className="mt-1.5 text-[15px] font-bold leading-snug tracking-[-0.01em] text-white">
                {w.station}
              </h4>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-white/[0.6]">
                {w.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* --- Desktop: horizontal Gantt ------------------------------------------- */
function DesktopGantt() {
  return (
    <div className="hidden md:block">
      {/* construction axis — GC milestones */}
      <div className="relative mb-3">
        <div
          aria-hidden
          className="h-px w-full"
          style={{ backgroundColor: "rgba(94,234,212,0.28)" }}
        />
        <div className="mt-2 flex justify-between">
          {constructionAxis.map((m) => (
            <span
              key={m}
              className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/45"
            >
              <span
                aria-hidden
                className="mr-1.5 inline-block h-[5px] w-[5px] -translate-y-px rounded-full"
                style={{ backgroundColor: "rgba(94,234,212,0.55)" }}
              />
              {m}
            </span>
          ))}
        </div>
        {/* faint vertical gridlines dropping from each milestone */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-[0] flex h-full justify-between"
        >
          {constructionAxis.map((m) => (
            <span
              key={m}
              className="block w-px"
              style={{ backgroundColor: "rgba(94,234,212,0.07)" }}
            />
          ))}
        </div>
      </div>

      {/* Sapphire phase-bars mapped onto the axis */}
      <div className="relative mt-7 space-y-3">
        {/* full-height gridlines behind the bars */}
        <div
          aria-hidden
          className="absolute inset-0 flex justify-between"
        >
          {constructionAxis.map((m) => (
            <span
              key={m}
              className="block w-px"
              style={{ backgroundColor: "rgba(94,234,212,0.06)" }}
            />
          ))}
        </div>

        {workflow.map((w, i) => (
          <div key={w.phase} className="relative h-12">
            {/* track */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 rounded-[5px]"
              style={{ backgroundColor: "rgba(255,255,255,0.018)" }}
            />
            {/* the phase bar */}
            <div
              className="absolute top-1/2 flex h-9 -translate-y-1/2 items-center rounded-[5px] border px-3"
              style={{
                left: `${w.axisStart}%`,
                width: `${w.axisSpan}%`,
                borderColor: TEAL,
                backgroundColor: "rgba(94,234,212,0.12)",
              }}
            >
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-white">
                <span
                  aria-hidden
                  className="mr-2 text-[#5EEAD4]/70"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {w.phase}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* axis caption */}
      <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/[0.4]">
        Sapphire phases mapped to the GC construction calendar
      </p>
    </div>
  );
}

export function PreWireGantt() {
  return (
    <Reveal delay={0.08}>
      <div>
        <MobileSpine />
        <DesktopGantt />
      </div>
    </Reveal>
  );
}
