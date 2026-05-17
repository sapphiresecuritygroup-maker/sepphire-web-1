import Link from "next/link";
import { Container, EyebrowPill, Reveal } from "@/components/primitives";
import { audiences } from "@/lib/home-content";
import { cn } from "@/lib/utils";
import { AUDIENCE_VIZZES } from "./audience-vizzes";

/**
 * E3 audiences section — light chapter. Asymmetric alternating rows: text and
 * an isometric viz, flipping side every row. Scope items render as mono chips.
 */
export function AudiencesSection() {
  return (
    <section className="bg-paper pb-21 text-ink md:pb-33">
      <Container>
        <Reveal>
          <header className="mb-16">
            <EyebrowPill tone="light" className="mb-6">
              {audiences.eyebrow}
            </EyebrowPill>
            <h2 className="max-w-[20ch] text-h2 text-ink text-balance">
              {audiences.titleLead}{" "}
              <span className="text-gold">{audiences.titleGold}</span>
            </h2>
          </header>
        </Reveal>

        <div>
          {audiences.rows.map((row, i) => {
            const Viz = AUDIENCE_VIZZES[row.viz];
            const flip = i % 2 === 1;
            return (
              <Reveal key={row.num}>
                <article
                  className={cn(
                    "grid items-center gap-7 border-t border-fog py-10 md:gap-14 md:py-14",
                    "first:border-t-0 md:grid-cols-2"
                  )}
                >
                  {/* Text */}
                  <div className={cn(flip && "md:order-2")}>
                    <div className="mb-5 flex items-baseline gap-3.5">
                      <span className="text-[56px] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink tabular-nums">
                        {row.num}
                        <span className="text-fog">{row.of}</span>
                      </span>
                      <span className="pb-1.5 font-mono text-micro uppercase tracking-[0.18em] text-gold">
                        {row.label}
                      </span>
                    </div>
                    <h3 className="mb-4 max-w-[18ch] text-h3 text-ink">
                      {row.title}
                    </h3>
                    {row.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="mb-3 max-w-[52ch] text-body-sm leading-[1.7] text-slate"
                      >
                        {p}
                      </p>
                    ))}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {row.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-fog bg-paper-2 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.04em] text-slate"
                        >
                          <span className="text-gold">· </span>
                          {chip}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={row.href}
                      className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-label uppercase tracking-[0.1em] text-ink"
                    >
                      {row.linkLabel} →
                    </Link>
                  </div>

                  {/* Viz */}
                  <div className={cn(flip && "md:order-1")}>
                    <div className="rounded-stage-lg border border-fog bg-paper-2 p-1.75 shadow-[0_24px_50px_-28px_rgba(11,37,69,0.22)]">
                      <div
                        className="relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-core p-7"
                        style={{
                          background:
                            "linear-gradient(160deg,#fbfcfd,#eef0f4)",
                        }}
                      >
                        <div className="e3-gridlines pointer-events-none absolute inset-4" />
                        <span className="absolute left-[18px] top-3.5 z-[3] font-mono text-[9px] uppercase tracking-[0.12em] text-mist">
                          {row.vizTag}
                        </span>
                        <Viz />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
