import {
  Container,
  Hairline,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/primitives";
import { established } from "@/lib/about-content";

/**
 * Section 06 of /about — "Established". Light field chapter.
 *
 * Treatment 03: two verifiable facts (2016 founded, Oct 2024 certified) on a
 * record rail. No padded fake timeline. The section makes a statement — "we
 * do not fabricate milestones" — so it has to read substantial, not thin:
 *   - oversized year typography (statements, not cards)
 *   - generous vertical rhythm (Section md:py-33 + inner spacing)
 *   - a record rail with real presence (prominent gold nodes, a labelled
 *     "Eight years of work" chip centered between them)
 *
 * Desktop: horizontal rail, fact 1 left-aligned, fact 2 right-aligned, each
 * sitting under its node. Mobile: the rail goes vertical, facts stack.
 */
export function EstablishedBlock() {
  const { eyebrow, title, intro, spanLabel, facts } = established;
  const [first, second] = facts;

  return (
    <Section bg="paper">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} deck={intro} tone="light" />

        {/* ---------- DESKTOP: horizontal rail ---------- */}
        <div className="mt-20 hidden md:block">
          <Reveal>
            {/* rail row: node ── chip ── node */}
            <div className="flex items-center">
              <RailNode />
              <div className="relative h-[2px] flex-1 bg-gold/30">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-paper px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  {spanLabel}
                </span>
              </div>
              <RailNode />
            </div>
          </Reveal>

          {/* facts row */}
          <div className="mt-12 grid grid-cols-2 gap-16">
            <Reveal>
              <Fact fact={first} align="left" />
            </Reveal>
            <Reveal delay={0.08}>
              <Fact fact={second} align="right" />
            </Reveal>
          </div>
        </div>

        {/* ---------- MOBILE: vertical rail ---------- */}
        <div className="mt-14 md:hidden">
          <div className="flex gap-6">
            {/* vertical rail spine */}
            <div
              aria-hidden
              className="relative flex w-3.5 flex-none flex-col items-center"
            >
              <RailNode />
              <div className="w-[2px] flex-1 bg-gold/30" />
              <RailNode />
            </div>
            {/* stacked facts, with the span label between them */}
            <div className="flex-1 space-y-12">
              <Reveal>
                <Fact fact={first} align="left" />
              </Reveal>
              <Reveal delay={0.04}>
                <span className="inline-block rounded-full border border-gold/40 bg-paper px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-gold">
                  {spanLabel}
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <Fact fact={second} align="left" />
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** Prominent gold record-rail node. */
function RailNode() {
  return (
    <span
      aria-hidden
      className="flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full border-2 border-gold bg-paper"
    >
      <span className="h-1 w-1 rounded-full bg-gold" />
    </span>
  );
}

interface FactData {
  year: string;
  title: string;
  body: string;
}

/** A single established fact — oversized year, title, hairline, body. */
function Fact({ fact, align }: { fact: FactData; align: "left" | "right" }) {
  const right = align === "right";
  return (
    <article className={right ? "md:text-right" : ""}>
      <p className="text-[64px] md:text-[88px] font-semibold leading-none tracking-tight text-ink tabular-nums">
        {fact.year}
      </p>
      <h3 className="mt-5 text-h3-m md:text-h3 text-ink text-balance">
        {fact.title}
      </h3>
      <Hairline tone="gold" className={`mt-6 ${right ? "md:ml-auto" : ""}`} />
      <p
        className={`mt-6 max-w-prose text-body text-slate ${
          right ? "md:ml-auto" : ""
        }`}
      >
        {fact.body}
      </p>
    </article>
  );
}
