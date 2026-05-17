import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { proofStats } from "@/lib/low-voltage-content";
import { cn } from "@/lib/utils";

/**
 * E3 /low-voltage proof tiles — light field chapter.
 *
 * Three-cell instrument panel, structurally mirroring /security's proof
 * section: paper-2 cells, fog dividers, ink numerals, flat crisp tabular
 * values (never animated up). The angle here is the closeout DELIVERABLE,
 * what the GC receives at handoff, distinct from the §6B process timeline.
 *
 * E3 differentiation: the cell eyebrow dot uses the teal engineering accent,
 * keeping the /low-voltage page consistent with its dark-chapter visuals
 * rather than borrowing /security's gold.
 */
export function LowVoltageProofSection() {
  return (
    <section className="bg-paper pb-21 pt-21 text-ink md:pb-33 md:pt-33">
      <Container>
        <SectionHeading
          split
          tone="light"
          eyebrow="Fig. 08 — Closeout Package"
          title={
            <>
              What the GC gets{" "}
              <span className="text-gold">at handoff.</span>
            </>
          }
          deck="The cable plant is only done when the paperwork is. Every Sapphire job closes out with certified, labeled, documented infrastructure."
          className="mb-16 md:mb-18"
        />

        <Reveal delay={0.1}>
          <div className="rounded-bezel-lg border border-fog bg-paper-2 p-1.75 shadow-[0_24px_60px_-40px_rgba(10,14,26,0.3)]">
            <div className="grid grid-cols-1 overflow-hidden rounded-stage bg-paper-2 sm:grid-cols-3">
              {proofStats.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    "px-7 py-9 transition-colors duration-[400ms] ease-house hover:bg-paper",
                    i > 0 && "border-t border-fog sm:border-l sm:border-t-0"
                  )}
                >
                  <p className="mb-4 flex items-center gap-2 font-mono text-micro uppercase tracking-[0.18em] text-slate">
                    <span
                      aria-hidden
                      className="h-[5px] w-[5px] rounded-full bg-[#2bb6a3]"
                    />
                    {s.label}
                  </p>
                  <p className="text-counter-m font-extrabold text-ink tabular-nums md:text-counter">
                    {s.value}
                  </p>
                  <p className="mt-4 max-w-[34ch] text-body-xs leading-[1.6] text-slate">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
