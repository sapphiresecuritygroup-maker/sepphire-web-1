import { Container, Reveal } from "@/components/primitives";
import { counters } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * E3 instrument-panel counter. Four cells in one double-bezel shell. Flat
 * crisp tabular numerals (never gradient-clipped). Hover lifts a cell to
 * Graphite-2.
 */
export function CounterSection() {
  return (
    <section className="bg-ink pb-21 md:pb-33">
      <Container>
        <Reveal>
          {/* shell */}
          <div className="rounded-bezel-lg border border-white/[0.07] bg-white/[0.025] p-1.75">
            <div className="grid grid-cols-2 overflow-hidden rounded-stage bg-graphite md:grid-cols-4">
              {counters.map((c, i) => (
                <div
                  key={c.label}
                  className={cn(
                    "px-7 py-9 shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)]",
                    "transition-colors duration-[400ms] ease-house hover:bg-graphite-2",
                    // vertical dividers
                    i > 0 && "md:border-l md:border-white/[0.05]",
                    i === 1 && "border-l border-white/[0.05]",
                    // horizontal divider for the mobile 2x2 wrap
                    i >= 2 && "border-t border-white/[0.05] md:border-t-0"
                  )}
                >
                  <p className="mb-4 flex items-center gap-2 font-mono text-micro uppercase tracking-[0.18em] text-mist">
                    <span
                      aria-hidden
                      className="h-[5px] w-[5px] rounded-full bg-gold"
                    />
                    {c.label}
                  </p>
                  <p className="flex items-baseline gap-1.5 text-counter-m text-white tabular-nums md:text-counter">
                    {c.value}
                    <span className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-gold">
                      {c.unit}
                    </span>
                  </p>
                  <p className="mt-4 max-w-[24ch] text-body-xs leading-[1.55] text-white/50">
                    {c.desc}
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
