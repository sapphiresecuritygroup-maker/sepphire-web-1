import Image from "next/image";
import { Container, EyebrowPill, Reveal, Section } from "@/components/primitives";
import { story } from "@/lib/about-content";
import type { Principal } from "@/lib/about-content";

/**
 * Section 01 of /about — "The Partnership". Dark engineering chapter, paired
 * with the hero. Two-stage editorial layout:
 *
 *   TOP — editorial intro: eyebrow + three story paragraphs in a centered
 *   max-w-prose block. Sets the company context before introducing the
 *   principals.
 *
 *   BOTTOM — principal cards: a 6/6 grid (side-by-side on desktop, stacked
 *   on mobile). Each card carries a 4:5 portrait slot and a gold-edged,
 *   double-bezel ID-style credential plate. Both plates carry the same
 *   visual weight: the principals are partners, not a hierarchy.
 *
 *   The portrait slot is empty-state by default (dashed-frame monogram —
 *   "S" for Sol, "Y" for Yonatan). When a real portrait is supplied via
 *   the `portrait` field on each principal in about-content.ts, it renders
 *   the photo instead. No component changes required.
 */
export function StorySpread() {
  const { eyebrow, paragraphs, principals } = story;

  return (
    <Section bg="ink" className="overflow-hidden">
      <Container>
        <Reveal>
          <EyebrowPill className="mb-12 md:mb-16">{eyebrow}</EyebrowPill>
        </Reveal>

        {/* TOP — three editorial paragraphs as the company intro. */}
        <div className="mx-auto max-w-prose space-y-7">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.04 + i * 0.05}>
              <p className="text-body-lg leading-[1.75] text-white/[0.74]">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        {/* BOTTOM — two principal cards, equal weight. */}
        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-12">
          {principals.map((principal, i) => (
            <PrincipalCard
              key={principal.name}
              principal={principal}
              delay={0.06 + i * 0.08}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function PrincipalCard({
  principal,
  delay,
}: {
  principal: Principal;
  delay: number;
}) {
  const { name, role, monogram, credLines, portrait } = principal;

  return (
    <Reveal delay={delay}>
      <article className="flex flex-col">
        {/* Portrait slot — 4:5. Empty state OR rendered photo. */}
        {portrait ? (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-core-lg border border-white/10 bg-graphite">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-[center_25%]"
              priority
            />
          </div>
        ) : (
          <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-core-lg border border-dashed border-gold/35 bg-white/[0.02]">
            <span
              aria-hidden
              className="font-serif text-[88px] leading-none text-gold/30"
            >
              {monogram}
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/35">
              Portrait · {name}
            </span>
          </div>
        )}

        {/* Credential plate — the section signature, repeated per principal. */}
        <div className="mt-5 rounded-bezel border border-gold/40 bg-[linear-gradient(155deg,rgba(201,169,97,0.1),transparent_62%)] p-1.75">
          <div className="rounded-core-lg border border-white/[0.06] bg-graphite/80 px-6 py-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
            <p className="text-h3-m md:text-h3 font-semibold leading-none tracking-tight text-white">
              {name}
            </p>
            <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
              {role}
            </p>
            <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
              {credLines.map((line) => (
                <p
                  key={line}
                  className="flex items-baseline gap-2.5 font-mono text-[12px] text-white/55"
                >
                  <span
                    aria-hidden
                    className="h-[5px] w-[5px] flex-none translate-y-[-1px] rounded-full bg-gold"
                  />
                  <span className="tabular-nums">{line}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
