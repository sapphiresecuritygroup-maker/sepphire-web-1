import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { proofStats } from "@/lib/maintenance-content";
import { cn } from "@/lib/utils";

/**
 * E3 /maintenance proof tiles — light field chapter.
 *
 * Three-cell instrument panel, structurally mirroring /security and
 * /low-voltage proof sections: paper-2 cells, fog dividers, ink numerals,
 * flat crisp tabular values (never animated up). The angle here is service
 * credibility: response time, the workmanship warranty, and brand-agnostic
 * service.
 *
 * The light chapter follows DESIGN.md: the H2 payoff span is standard gold
 * (the §6 amber accent stays inside the dark Service Record section only).
 * The cell eyebrow dot uses a desaturated amber so the light chapter still
 * nods to the /maintenance accent without going neon.
 */
export function MaintenanceProofSection() {
  return (
    <section className="bg-paper pb-21 pt-21 text-ink md:pb-33 md:pt-33">
      <Container>
        <SectionHeading
          split
          tone="light"
          eyebrow="Fig. 08 — Service Standard"
          title={
            <>
              What you get when{" "}
              <span className="text-gold">you call us.</span>
            </>
          }
          deck="A repair is only finished when the system is working and the work is on record. Every Sapphire service call closes out the same way."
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
                      className="h-[5px] w-[5px] rounded-full"
                      style={{ backgroundColor: "#A07E3C" }}
                    />
                    {s.label}
                  </p>
                  <p className="text-counter-m font-extrabold text-ink tabular-nums md:text-counter">
                    {s.value}
                  </p>
                  <p className="mt-4 max-w-[34ch] text-body-xs leading-[1.6] text-slate">
                    {s.support}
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
