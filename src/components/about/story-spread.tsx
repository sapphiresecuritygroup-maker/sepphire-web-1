import Image from "next/image";
import {
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  Section,
} from "@/components/primitives";
import { story } from "@/lib/about-content";

/**
 * Section 02 of /about. Two-column editorial spread.
 *
 *   LEFT (md:col-span-5):
 *     If `story.portrait` is set: rendered portrait + caption.
 *     If `story.portrait` is undefined: typographic credential block
 *       (oversized founder name + role + Akuvox cert credit lines).
 *
 *   RIGHT (md:col-span-7):
 *     Three paragraphs at body-lg (20px), line-height ~1.7.
 *
 * The credential block is the no-portrait state. Swap is one prop change
 * in about-content.ts when Sol delivers a photo.
 */
export function StorySpread() {
  const { eyebrow, credential, portrait, paragraphs } = story;

  return (
    <Section bg="paper">
      <Container>
        <Reveal>
          <Hairline tone="fog" width="short" className="mb-12" />
          <Eyebrow tone="mist">{eyebrow}</Eyebrow>
        </Reveal>

        <article className="mt-16 grid items-start gap-12 md:mt-20 md:grid-cols-12 md:gap-16">
          {/* LEFT column: portrait OR typographic credential block */}
          <div className="md:col-span-5">
            <Reveal>
              {portrait ? (
                <div>
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-fog">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <p className="mt-6 text-micro uppercase tracking-eyebrow text-ink">
                    {credential.name} · {credential.role}
                  </p>
                  {credential.credLines.map((line) => (
                    <p
                      key={line}
                      className="mt-2 text-micro uppercase tracking-eyebrow text-mist"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ) : (
                <CredentialBlock
                  name={credential.name}
                  role={credential.role}
                  credLines={[...credential.credLines]}
                />
              )}
            </Reveal>
          </div>

          {/* RIGHT column: three paragraphs */}
          <div className="md:col-span-7">
            <div className="max-w-prose space-y-8">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 + i * 0.04}>
                  <p className="text-body-lg leading-[1.7] text-slate">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </article>
      </Container>
    </Section>
  );
}

/**
 * Typographic credential block. Used when no founder portrait is available.
 * Treats the absence of a photo as intentional editorial weight.
 */
function CredentialBlock({
  name,
  role,
  credLines,
}: {
  name: string;
  role: string;
  credLines: string[];
}) {
  return (
    <div className="border-l border-fog pl-8 md:pl-10">
      {/* Oversized founder name. Display weight, tight tracking. */}
      <p className="text-h2-m md:text-h2 font-semibold leading-none tracking-tight text-ink">
        {name}
      </p>
      <Hairline tone="gold" className="mt-6" />
      {/* Role */}
      <p className="mt-6 text-micro uppercase tracking-eyebrow text-ink">
        {role}
      </p>
      {/* Credential lines (Akuvox cert, etc.) */}
      <div className="mt-3 space-y-1.5">
        {credLines.map((line) => (
          <p
            key={line}
            className="text-micro uppercase tracking-eyebrow text-mist"
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
