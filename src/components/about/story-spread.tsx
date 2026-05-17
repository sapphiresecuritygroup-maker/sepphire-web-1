import Image from "next/image";
import { Container, EyebrowPill, Reveal, Section } from "@/components/primitives";
import { story } from "@/lib/about-content";

/**
 * Section 01 of /about — "The Story". Dark engineering chapter, paired with
 * the hero. Two-column editorial spread.
 *
 *   LEFT (md:col-span-5):
 *     Portrait slot (4:5). Empty state = a dignified dashed-frame "S"
 *     monogram; when `story.portrait` is set it renders the photo instead.
 *     Below it sits the FOUNDER CREDENTIAL PLATE — the signature object of
 *     this section: a gold-edged, double-bezel ID-style plate carrying the
 *     founder name, role, and Akuvox credential lines.
 *
 *   RIGHT (md:col-span-7):
 *     Eyebrow + three story paragraphs at body-lg.
 *
 * Swapping in a real portrait is one prop change in about-content.ts
 * (`story.portrait = { src, alt }`). No placeholder cleanup needed.
 */
export function StorySpread() {
  const { eyebrow, credential, portrait, paragraphs } = story;

  return (
    <Section bg="ink" className="overflow-hidden">
      <Container>
        <Reveal>
          <EyebrowPill className="mb-12 md:mb-16">{eyebrow}</EyebrowPill>
        </Reveal>

        <article className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
          {/* LEFT — portrait slot + credential plate */}
          <div className="md:col-span-5">
            <Reveal>
              {/* Portrait slot — 4:5. Empty state OR rendered photo. */}
              {portrait ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-core-lg border border-white/10 bg-graphite">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-core-lg border border-dashed border-gold/35 bg-white/[0.02]">
                  <span
                    aria-hidden
                    className="font-serif text-[88px] leading-none text-gold/30"
                  >
                    S
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/35">
                    Portrait · Sol Cohen
                  </span>
                </div>
              )}
            </Reveal>

            {/* Founder credential plate — the section signature. */}
            <Reveal delay={0.08}>
              <div className="mt-5 rounded-bezel border border-gold/40 bg-[linear-gradient(155deg,rgba(201,169,97,0.1),transparent_62%)] p-1.75">
                <div className="rounded-core-lg border border-white/[0.06] bg-graphite/80 px-6 py-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <p className="text-h3-m md:text-h3 font-semibold leading-none tracking-tight text-white">
                    {credential.name}
                  </p>
                  <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                    {credential.role}
                  </p>
                  <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {credential.credLines.map((line) => (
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
            </Reveal>
          </div>

          {/* RIGHT — three story paragraphs */}
          <div className="md:col-span-7">
            <div className="max-w-prose space-y-7">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.06 + i * 0.05}>
                  <p className="text-body-lg leading-[1.75] text-white/[0.74]">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </article>
      </Container>
    </Section>
  );
}
