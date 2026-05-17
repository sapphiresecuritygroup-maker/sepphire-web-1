import { Clock, Hammer, ShieldCheck, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { whySapphire } from "@/lib/home-content";

/**
 * E3 Why Sapphire — light chapter. Four commitments as an editorial column,
 * each with a mono "REF." index, a framed monochrome icon, title, and body.
 * Fog hairlines separate them. A weight-800 pull-quote in a light bezel
 * frame sits between commitments 2 and 3.
 */
const COMMITMENT_ICONS: LucideIcon[] = [
  UserRound, // owner led
  ShieldCheck, // akuvox certified
  Hammer, // built clean
  Clock, // 24/7 response
];

export function WhySapphireSection() {
  const { eyebrow, titleLead, titleGold, deck, commitments, pullQuote } =
    whySapphire;

  return (
    <section className="bg-paper py-21 text-ink md:py-33">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          tone="light"
          title={
            <>
              {titleLead} <span className="text-gold">{titleGold}</span>
            </>
          }
          deck={deck}
          className="mb-14 md:mb-18"
        />

        <div className="mx-auto max-w-[820px]">
          {commitments.map((c, i) => {
            const Icon = COMMITMENT_ICONS[i];
            return (
              <div key={c.title}>
                <Reveal>
                  <article className="grid gap-5 py-10 md:grid-cols-[auto_1fr] md:gap-10 md:py-12">
                    {/* Icon + ref — double-bezel framed icon, E3 card language */}
                    <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-4">
                      <span className="shrink-0 rounded-core border border-fog bg-paper-2 p-1">
                        <span className="grid h-12 w-12 place-items-center rounded-[7px] border border-fog bg-gold/[0.06]">
                          <Icon
                            className="h-[26px] w-[26px] text-gold"
                            strokeWidth={1.6}
                          />
                        </span>
                      </span>
                      <span className="font-mono text-label uppercase tracking-label text-mist">
                        Ref. {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {/* Title + body */}
                    <div>
                      <h3 className="text-h3 text-ink text-balance">
                        {c.title}
                      </h3>
                      <p className="mt-4 text-body-lg text-slate">{c.body}</p>
                    </div>
                  </article>
                </Reveal>

                {i < commitments.length - 1 ? (
                  <div aria-hidden className="h-px w-full bg-fog" />
                ) : null}

                {/* Pull-quote between commitments 2 and 3 — framed, prominent */}
                {i === 1 ? (
                  <Reveal>
                    <figure className="my-8 rounded-bezel border border-fog bg-paper-2 p-1.75 md:my-12">
                      <blockquote className="rounded-core-lg bg-paper px-8 py-12 text-center md:px-14 md:py-16">
                        <span
                          aria-hidden
                          className="font-mono text-[52px] leading-none text-gold/45"
                        >
                          &ldquo;
                        </span>
                        <p className="mt-2 text-[clamp(28px,4.2vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink text-balance">
                          {pullQuote}
                        </p>
                        <figcaption className="mt-7 font-mono text-label uppercase tracking-label text-gold">
                          The Sapphire Standard
                        </figcaption>
                      </blockquote>
                    </figure>
                  </Reveal>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
