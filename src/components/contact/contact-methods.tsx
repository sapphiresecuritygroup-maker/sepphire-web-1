import { ArrowUpRight } from "lucide-react";
import {
  Container,
  Eyebrow,
  Hairline,
  Reveal,
  Section,
} from "@/components/primitives";
import { contactMethods, officeHours } from "@/lib/contact-content";
import { cn } from "@/lib/utils";

/**
 * Section 02 of /contact. Two-column desktop / stacked mobile.
 *
 * LEFT: three editorial tap-target blocks (Call / Text / Email). Each block
 *       is a full-width anchor with icon + label + value rendered as 2 rows.
 *       Min 88px mobile / 104px desktop tap target. Entire block clickable.
 *
 * RIGHT: office hours as an editorial list with tabular-nums alignment,
 *        plus the "Always — 24/7 emergency response" line set apart.
 */
export function ContactMethods() {
  return (
    <Section bg="paper">
      <Container>
        <div className="grid items-start gap-16 md:grid-cols-12 md:gap-20">
          {/* LEFT — contact methods */}
          <div className="md:col-span-7">
            <Reveal>
              <Hairline tone="fog" width="short" className="mb-12" />
              <Eyebrow tone="mist">02 — Reach us</Eyebrow>
              <h2 className="mt-6 text-h2-m md:text-h2 text-ink text-balance">
                Three ways in. Pick the one that suits you.
              </h2>
            </Reveal>

            <ul className="mt-12 space-y-4 md:mt-16 md:space-y-5">
              {contactMethods.map((m, i) => (
                <Reveal key={m.label} delay={0.05 + i * 0.04}>
                  <li>
                    <a
                      href={m.href}
                      aria-label={`${m.label} Sapphire Security at ${m.value}`}
                      className={cn(
                        "group flex min-h-[88px] items-center gap-6 border border-fog bg-white px-6 py-5 md:min-h-[104px] md:gap-8 md:px-8 md:py-6",
                        "transition-colors duration-200 hover:border-ink"
                      )}
                    >
                      <m.icon
                        className="h-6 w-6 shrink-0 text-mist transition-colors duration-200 group-hover:text-ink"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-micro uppercase tracking-eyebrow text-mist">
                          {m.label}
                        </p>
                        <p className="mt-1.5 truncate text-h4-m md:text-h4 font-semibold text-ink tracking-tight tabular-nums">
                          {m.value}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-mist transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </a>
                    {m.note ? (
                      <p className="mt-3 px-2 text-body-sm text-slate">
                        {m.note}
                      </p>
                    ) : null}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* RIGHT — office hours */}
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <Hairline tone="fog" width="short" className="mb-12" />
              <Eyebrow tone="mist">{officeHours.eyebrow}</Eyebrow>
              <Hairline tone="gold" className="mt-6" />

              <dl className="mt-8 space-y-4">
                {officeHours.schedule.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-baseline justify-between gap-6 border-b border-fog pb-4"
                  >
                    <dt className="text-micro uppercase tracking-eyebrow text-mist">
                      {row.day}
                    </dt>
                    <dd className="text-body text-ink tabular-nums">
                      {row.time}
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-6 pt-6">
                  <dt className="text-micro uppercase tracking-eyebrow text-gold">
                    {officeHours.always.day}
                  </dt>
                  <dd className="text-body text-ink">
                    {officeHours.always.time}
                  </dd>
                </div>
              </dl>

              <p className="mt-8 text-body-sm text-slate">
                {officeHours.footnote}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
