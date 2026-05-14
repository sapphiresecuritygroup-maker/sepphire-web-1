import { ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink, Container, Eyebrow, Reveal } from "@/components/primitives";
import { hero } from "@/lib/home-content";
import { site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Hero section.
 *
 * Background is a slot prop. Default = solid Ink (#0A0E1A). Future state can
 * pass <HeroImage src="..." /> with the DESIGN.md gradient overlay baked in,
 * with zero changes to the rest of this component.
 *
 * Layout: full-viewport flex column. Eyebrow top, slogan + lead + CTAs
 * vertically centered, trust badges anchored at bottom with a thin top divider.
 */
interface HeroProps {
  /** Background layer. Render any absolutely-positioned content. Defaults to solid Ink. */
  background?: ReactNode;
}

export function Hero({ background }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Background slot. Layer behind the content. */}
      <div className="absolute inset-0 z-0" aria-hidden>
        {background ?? <div className="absolute inset-0 bg-ink" />}
      </div>

      {/* Content layer. min-h ensures hero fills the viewport minus the
          16/20px header height. 90vh on mobile, full vh from md up. */}
      <Container className="relative z-10 flex min-h-[calc(90vh-4rem)] flex-col pt-24 pb-12 md:min-h-[calc(100vh-5rem)] md:pt-32 md:pb-16 lg:pb-20">
        <Reveal>
          <Eyebrow tone="white">{hero.eyebrow}</Eyebrow>
        </Reveal>

        <div className="flex flex-1 flex-col justify-center py-16 md:py-20">
          <Reveal delay={0.05}>
            <h1 className="max-w-prose text-display-m md:text-display text-white text-balance">
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-prose text-body-lg text-white/75">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={telHref}
                surface="dark"
                size="lg"
                aria-label={`Call Sapphire Security at ${site.phone.display}`}
                className="tabular-nums"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                Call {site.phone.display}
              </ButtonLink>
              <ButtonLink
                href="#services"
                surface="dark"
                variant="secondary"
                size="lg"
              >
                Explore services
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <TrustBadgeRow />
        </Reveal>
      </Container>
    </section>
  );
}

function TrustBadgeRow() {
  return (
    <div className="border-t border-white/10 pt-8 md:pt-12">
      <ul className="-mx-3 flex flex-wrap items-center md:flex-nowrap">
        {hero.badges.map((b, i) => (
          <li
            key={b.label}
            className={cn(
              "flex items-center gap-2 px-3 py-1 md:py-0",
              i > 0 && "md:border-l md:border-white/15"
            )}
          >
            <b.icon className="h-4 w-4 text-mist" strokeWidth={2} aria-hidden />
            <span className="text-[14px] font-medium text-white/85">{b.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
