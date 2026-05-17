import { Check } from "lucide-react";
import { Container, Reveal } from "@/components/primitives";
import type { ServiceSectionData } from "@/lib/security-content";
import { cn } from "@/lib/utils";
import { SERVICE_VIZZES, VIZ_META } from "./service-vizzes";

/**
 * E3 /low-voltage service section. Dark engineering chapter.
 *
 * Split layout mirroring /security's service-section structure: a copy side
 * (eyebrow, title, two paragraphs, feature list) and a visual side (signature
 * SVG in a double-bezel stage + a "Typical deployment" scope card). The
 * `reverse` flag alternates which side leads.
 *
 * E3 differentiation: the accent is TEAL (#5EEAD4), not gold — gold is
 * reserved for /security (Akuvox / certified). There is no featured/gold
 * variant here: every low-voltage service carries equal weight. The
 * `trustNote` field renders the "Built for: ..." audience line.
 */
interface ServiceSectionProps {
  data: ServiceSectionData;
  reverse?: boolean;
}

/* --- Dark-chapter scope callout card ------------------------------------- */
function ScopeCard({
  number,
  label,
  items,
}: {
  number: string;
  label: string;
  items: string[];
}) {
  return (
    <div className="rounded-bezel border border-white/[0.07] bg-white/[0.025] p-1.75">
      <div className="rounded-core-lg bg-graphite p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] md:p-7">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-micro uppercase tracking-eyebrow text-mist">
            {label}
          </p>
          <span
            aria-hidden
            className="font-mono text-[26px] font-semibold leading-none text-white/[0.14] tabular-nums"
          >
            {number}
          </span>
        </div>
        <span
          aria-hidden
          className="mt-4 block h-px w-full bg-gradient-to-r from-[#5EEAD4]/55 to-transparent"
        />
        <ul className="mt-6 space-y-3.5">
          {items.map((line) => (
            <li
              key={line}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.04em] text-white/[0.62]"
            >
              <span
                aria-hidden
                className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#5EEAD4]"
              />
              <span className="leading-snug tracking-normal">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* --- Visual stage -------------------------------------------------------- */
function VizStage({ id }: { id: string }) {
  const Viz = SERVICE_VIZZES[id as keyof typeof SERVICE_VIZZES];
  const meta = VIZ_META[id];
  if (!Viz || !meta) return null;

  return (
    <div className="rounded-bezel-xl border border-white/[0.07] bg-white/[0.025] p-2">
      <div
        className="relative overflow-hidden rounded-stage-lg px-4 pb-5 pt-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] md:px-6 md:pb-6"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 42%, rgba(11,37,69,0.5) 0%, transparent 70%), #0C1120",
        }}
      >
        <div className="e3-dotgrid pointer-events-none absolute inset-0" />
        <div className="relative z-[3] mb-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
            <span
              aria-hidden
              className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#5EEAD4]"
            />
            {meta.tag}
          </span>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-white/[0.32]">
            {meta.part}
          </span>
        </div>

        <div className="relative z-[2] mx-auto max-w-[360px]">
          <Viz />
        </div>

        <p className="relative z-[2] mt-3 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
          {meta.caption}
        </p>
      </div>
    </div>
  );
}

export function ServiceSection({ data, reverse = false }: ServiceSectionProps) {
  return (
    <section id={data.id} className="scroll-mt-40 bg-ink py-16 md:py-24">
      <Container>
        <article
          className="grid items-start gap-12 md:grid-cols-12 md:gap-14"
          aria-labelledby={`${data.id}-title`}
        >
          {/* --- Copy column --- */}
          <div
            className={cn(
              "md:col-span-6",
              reverse ? "md:order-2" : "md:order-1"
            )}
          >
            <Reveal>
              <p className="font-mono text-label-sm uppercase tracking-[0.16em] text-[#5EEAD4]">
                {data.eyebrow}
              </p>
              <h2
                id={`${data.id}-title`}
                className="mt-4 text-h2 text-white text-balance"
              >
                {data.title}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5">
                {data.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="max-w-[46ch] text-body text-white/[0.7]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 space-y-3.5">
                {data.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-body-sm text-white/[0.82]"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-[#5EEAD4]/40 bg-[#5EEAD4]/[0.08]"
                    >
                      <Check
                        className="h-2.5 w-2.5 text-[#5EEAD4]"
                        strokeWidth={3}
                      />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {data.trustNote ? (
              <Reveal delay={0.2}>
                <p className="mt-8 border-t border-white/[0.08] pt-5 text-body-xs text-mist">
                  {data.trustNote}
                </p>
              </Reveal>
            ) : null}
          </div>

          {/* --- Visual column --- */}
          <div
            className={cn(
              "flex flex-col gap-5 md:col-span-6",
              reverse ? "md:order-1" : "md:order-2"
            )}
          >
            <Reveal delay={0.12}>
              <VizStage id={data.id} />
            </Reveal>
            <Reveal delay={0.18}>
              <ScopeCard
                number={data.scope.number}
                label={data.scope.label}
                items={data.scope.items}
              />
            </Reveal>
          </div>
        </article>
      </Container>
    </section>
  );
}
