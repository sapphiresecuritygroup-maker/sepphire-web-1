import { Check, ShieldCheck } from "lucide-react";
import { Container, Reveal } from "@/components/primitives";
import type { ServiceSectionData } from "@/lib/security-content";
import { cn } from "@/lib/utils";
import { SERVICE_VIZZES, VIZ_META } from "./service-vizzes";

/**
 * E3 /security service section. Dark engineering chapter.
 *
 * Split layout: a copy side (eyebrow, title, two paragraphs, feature list with
 * gold check icons) and a visual side (the signature SVG in a double-bezel
 * stage, plus a "Typical deployment" scope callout card). The reverse flag
 * alternates which side leads, section to section.
 *
 * The featured variant (Akuvox / Intercoms) wraps the whole section in a gold
 * double-bezel and adds a prominent gold badge bar above the title plus a
 * standalone cert chip. Combined with the cert chip drawn inside the topology
 * visual, "Akuvox Certified Installer" appears three times in that section.
 */
interface ServiceSectionProps {
  data: ServiceSectionData;
  reverse?: boolean;
}

const CERT_LINE = "Cert #AKV-SC-98765 · issued October 2024";

/* --- Dark-chapter scope callout card ------------------------------------- */
function ScopeCard({
  number,
  label,
  items,
  featured,
}: {
  number: string;
  label: string;
  items: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-bezel border p-1.75",
        featured
          ? "border-gold/40 bg-gold/[0.04]"
          : "border-white/[0.07] bg-white/[0.025]"
      )}
    >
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
          className="mt-4 block h-px w-full bg-gradient-to-r from-gold/55 to-transparent"
        />
        <ul className="mt-6 space-y-3.5">
          {items.map((line) => (
            <li
              key={line}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.04em] text-white/[0.62]"
            >
              <span
                aria-hidden
                className="h-[5px] w-[5px] shrink-0 rounded-full bg-gold"
              />
              <span className="leading-snug tracking-normal">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* --- Akuvox cert chip — standalone, badge instance #3 -------------------- */
function CertChip() {
  return (
    <div className="flex items-center gap-3.5 rounded-core border border-gold/40 bg-gold/[0.06] px-4 py-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/55">
        <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={2} />
      </span>
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
          Akuvox Certified Installer
        </span>
        <span className="mt-0.5 block font-mono text-[9px] tracking-[0.04em] text-white/45">
          {CERT_LINE}
        </span>
      </span>
    </div>
  );
}

/* --- Visual stage -------------------------------------------------------- */
function VizStage({ id, featured }: { id: string; featured?: boolean }) {
  const Viz = SERVICE_VIZZES[id as keyof typeof SERVICE_VIZZES];
  const meta = VIZ_META[id];
  if (!Viz || !meta) return null;

  return (
    <div
      className={cn(
        "rounded-bezel-xl border p-2",
        featured
          ? "border-gold/40 bg-gold/[0.04]"
          : "border-white/[0.07] bg-white/[0.025]"
      )}
    >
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
              className="h-[5px] w-[5px] shrink-0 rounded-full bg-gold"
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
  const inner = (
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
          {/* featured badge bar — badge instance #1 */}
          {data.featured && data.badge ? (
            <Reveal>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold bg-gold/[0.08] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                {data.badge}
              </span>
            </Reveal>
          ) : null}

          <Reveal delay={data.featured ? 0.06 : 0}>
            <p className="font-mono text-label-sm uppercase tracking-[0.16em] text-gold">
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
                <p key={idx} className="max-w-[46ch] text-body text-white/[0.7]">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* featured emphasis callout — gold left-rule */}
          {data.callout ? (
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[46ch] border-l-2 border-gold bg-gold/[0.05] py-3 pl-4 pr-3 text-body-sm text-gold">
                {data.callout}
              </p>
            </Reveal>
          ) : null}

          <Reveal delay={0.16}>
            <ul className="mt-8 space-y-3.5">
              {data.features.map((f) => (
                <li key={f} className="flex gap-3 text-body-sm text-white/[0.82]">
                  <span
                    aria-hidden
                    className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/[0.08]"
                  >
                    <Check className="h-2.5 w-2.5 text-gold" strokeWidth={3} />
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
            <VizStage id={data.id} featured={data.featured} />
          </Reveal>
          <Reveal delay={0.18}>
            <ScopeCard
              number={data.scope.number}
              label={data.scope.label}
              items={data.scope.items}
              featured={data.featured}
            />
          </Reveal>
          {data.featured ? (
            <Reveal delay={0.24}>
              <CertChip />
            </Reveal>
          ) : null}
        </div>
      </article>
    </Container>
  );

  return (
    <section id={data.id} className="scroll-mt-40 bg-ink py-16 md:py-24">
      {data.featured ? (
        <Container>
          {/* gold double-bezel framing the whole featured section */}
          <div
            className="rounded-bezel-xl border border-gold/45 p-3 md:p-5"
            style={{
              background:
                "linear-gradient(180deg, rgba(201,169,97,0.08), rgba(201,169,97,0.015))",
            }}
          >
            <div className="rounded-stage-lg border border-gold/25 bg-ink/60 px-1 py-10 md:px-2 md:py-12">
              {inner}
            </div>
          </div>
        </Container>
      ) : (
        inner
      )}
    </section>
  );
}
