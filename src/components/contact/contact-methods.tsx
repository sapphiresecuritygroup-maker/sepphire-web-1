import { ArrowUpRight } from "lucide-react";
import { Container, EyebrowPill, Reveal, Section } from "@/components/primitives";
import { contactMethods, officeHours } from "@/lib/contact-content";

/**
 * Section 01 of /contact — "How to reach us". Dark engineering chapter,
 * paired with the hero.
 *
 *   LEFT: three direct-channel tap-targets (Call / Text / Email), each a
 *         full-block anchor built as an E3 double-bezel card. Min 88px
 *         mobile / 104px desktop tap height. Gold appears only on
 *         hover/focus (border, value, arrow) — accent discipline.
 *
 *   RIGHT: the availability cluster — a gold "24/7 emergency response"
 *          headline with a slow status pulse, then the scheduled office
 *          hours as a tabular list.
 *
 * No contact form, by project rule: direct contact only.
 */
export function ContactMethods() {
  return (
    <Section bg="ink">
      <Container>
        <Reveal>
          <EyebrowPill className="mb-7">01 — How to reach us</EyebrowPill>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="max-w-[18ch] text-h2 text-white text-balance">
            Three ways in. One real person.
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 md:mt-16 md:grid-cols-12 md:gap-16">
          {/* LEFT — the three channels */}
          <div className="md:col-span-7">
            <ul className="space-y-4">
              {contactMethods.map((m, i) => (
                <Reveal key={m.label} delay={0.05 + i * 0.05}>
                  <li>
                    <a
                      href={m.href}
                      aria-label={`${m.label} Sapphire Security at ${m.value}`}
                      className="group block rounded-bezel border border-white/[0.07] bg-white/[0.025] p-1.75 transition-[border-color] duration-300 ease-house hover:border-gold/40 focus-visible:border-gold/60 focus-visible:outline-none"
                    >
                      <div className="flex min-h-[80px] items-center gap-5 rounded-core-lg bg-graphite px-5 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] md:min-h-[92px] md:gap-6 md:px-7">
                        <span
                          aria-hidden
                          className="flex h-11 w-11 flex-none items-center justify-center rounded-core border border-white/[0.08] text-gold transition-colors duration-300 ease-house group-hover:border-gold/40"
                        >
                          <m.icon className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                            {m.label}
                          </p>
                          {m.label === "Email" ? (
                            // Long address: small, and given a clean break
                            // opportunity at the @ so it never breaks mid-word.
                            <p className="mt-1 text-[14px] font-semibold leading-tight tracking-tight text-white transition-colors duration-300 ease-house group-hover:text-gold md:text-[15.5px]">
                              {m.value.split("@")[0]}
                              <wbr />@{m.value.split("@")[1]}
                            </p>
                          ) : (
                            <p className="mt-1 truncate text-[17px] font-semibold tracking-tight text-white tabular-nums transition-colors duration-300 ease-house group-hover:text-gold md:text-[19px]">
                              {m.value}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight
                          aria-hidden
                          className="h-5 w-5 flex-none text-white/35 transition-all duration-300 ease-house group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                          strokeWidth={2.2}
                        />
                      </div>
                    </a>
                    {m.note ? (
                      <p className="mt-2.5 px-1 text-body-sm text-white/55">
                        {m.note}
                      </p>
                    ) : null}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* RIGHT — availability cluster */}
          <div className="md:col-span-5">
            <Reveal delay={0.12}>
              <div className="rounded-bezel border border-gold/25 bg-[linear-gradient(160deg,rgba(201,169,97,0.07),transparent_64%)] p-1.75">
                <div className="rounded-core-lg bg-graphite/80 px-6 py-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <p className="flex items-center gap-2.5 text-[15px] font-semibold text-gold">
                    <span
                      aria-hidden
                      className="status-pulse h-2 w-2 flex-none rounded-full bg-gold shadow-[0_0_9px_#C9A961]"
                    />
                    24/7 emergency response
                  </p>
                  <p className="mt-3 text-body-sm text-white/60">
                    {officeHours.footnote}
                  </p>

                  <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                    {officeHours.eyebrow}
                  </p>
                  <dl className="mt-3 border-t border-white/[0.08]">
                    {officeHours.schedule.map((row) => (
                      <div
                        key={row.day}
                        className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] py-3"
                      >
                        <dt className="font-mono text-[12px] uppercase tracking-[0.1em] text-white/55">
                          {row.day}
                        </dt>
                        <dd className="font-mono text-[12.5px] text-white/80 tabular-nums">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
