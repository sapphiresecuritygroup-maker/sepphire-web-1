import { Container, Reveal } from "@/components/primitives";
import { proofStats } from "@/lib/security-content";
import { cn } from "@/lib/utils";

/**
 * E3 /security proof tiles — light field chapter.
 *
 * Three-cell instrument panel, mirroring the home counter section but
 * reskinned for the light chapter: paper-2 cells, fog dividers, ink numerals.
 * Flat crisp tabular values, never animated up.
 */
export function ProofSection() {
  return (
    <section className="bg-paper pb-21 text-ink md:pb-33">
      <Container>
        <Reveal>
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
                      className="h-[5px] w-[5px] rounded-full bg-gold"
                    />
                    {s.label}
                  </p>
                  <p className="text-counter-m font-extrabold text-ink tabular-nums md:text-counter">
                    {s.value}
                  </p>
                  <p className="mt-4 max-w-[30ch] text-body-xs leading-[1.6] text-slate">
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
