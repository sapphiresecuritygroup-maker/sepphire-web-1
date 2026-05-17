import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { services } from "@/lib/home-content";
import { SERVICE_VIZZES } from "./service-vizzes";

/**
 * E3 services section. Three double-bezel cards, each with an isometric viz
 * panel up top and the service copy below. Hover lifts the card and warms
 * its border to gold.
 */
export function ServicesSection() {
  return (
    <section id="services" className="bg-ink py-21 md:py-33">
      <Container>
        <SectionHeading
          split
          eyebrow={services.eyebrow}
          title={
            <>
              {services.titleLead}{" "}
              <span className="text-gold">{services.titleGold}</span>
            </>
          }
          deck={services.deck}
          className="mb-16 md:mb-18"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {services.cards.map((card, i) => {
            const Viz = SERVICE_VIZZES[card.viz];
            return (
              <Reveal key={card.idTag} delay={0.08 * (i + 1)}>
                <article className="group h-full rounded-bezel border border-white/[0.07] bg-white/[0.025] p-1.75 transition-[transform,border-color] duration-500 ease-house hover:-translate-y-1.5 hover:border-gold/35">
                  <div className="flex h-full flex-col overflow-hidden rounded-core-lg bg-graphite shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                    {/* viz */}
                    <div
                      className="relative flex h-[218px] items-center justify-center border-b border-white/[0.06] p-7"
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 90% at 50% 30%, rgba(11,37,69,0.45) 0%, transparent 70%), #0C1120",
                      }}
                    >
                      <div className="e3-gridlines-dark pointer-events-none absolute inset-3.5" />
                      <span className="absolute left-4 top-3.5 font-mono text-[9px] uppercase tracking-[0.12em] text-gold">
                        {card.idTag}
                      </span>
                      <span className="absolute right-4 top-3.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/[0.38]">
                        {card.partNumber}
                      </span>
                      <Viz />
                    </div>
                    {/* body */}
                    <div className="flex flex-1 flex-col p-7">
                      <p className="mb-3.5 font-mono text-label-sm uppercase tracking-[0.16em] text-gold">
                        {card.label}
                      </p>
                      <h3 className="text-h4 text-white">{card.title}</h3>
                      <p className="mb-6 mt-3 flex-1 text-body-sm text-white/[0.62]">
                        {card.body}
                      </p>
                      <Link
                        href={card.href}
                        className="flex w-full items-center gap-2 border-t border-white/[0.09] pt-4 font-mono text-label uppercase tracking-[0.1em] text-white"
                      >
                        {card.linkLabel}
                        <ArrowRight
                          className="ml-auto h-3.5 w-3.5 text-gold transition-transform duration-[400ms] ease-house group-hover:translate-x-1"
                          strokeWidth={2}
                        />
                      </Link>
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
