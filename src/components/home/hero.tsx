import Image from "next/image";
import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Target } from "lucide-react";
import { ButtonLink, Container, EyebrowPill, Reveal } from "@/components/primitives";
import { hero } from "@/lib/home-content";
import { site, telHref } from "@/lib/site";

/**
 * E3 hero. Cinematic blue-hour photo, single constructed bottom-up gradient,
 * sapphire glow rising from bottom-left, one camera annotation ornament.
 * Content sits bottom-aligned: eyebrow pill, display H1, lead + CTAs, meta row.
 */
const BADGE_ICONS = [ShieldCheck, Clock, Target, MapPin];

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden pb-16 pt-28 md:pt-0">
      {/* Photo — desktop keeps the landscape framing; mobile gets a
          portrait-tuned crop of the same image so the house and eave
          camera stay composed on a 375px viewport. */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-home.png"
          alt="A Connecticut home at blue hour with warm window light and a security camera on the eave"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-[center_38%] md:block"
        />
        <Image
          src="/hero-home-mobile.png"
          alt="A Connecticut home at blue hour with warm window light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[42%_center] md:hidden"
        />
        {/* Single constructed gradient — bottom-up + soft top fade for the nav */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,11,20,0.55) 0%, rgba(8,11,20,0) 22%, rgba(8,11,20,0) 42%, rgba(8,11,20,0.82) 78%, #080B14 100%)",
          }}
        />
      </div>

      {/* Atmospheric sapphire glow, bottom-left */}
      <div
        aria-hidden
        className="absolute -bottom-50 -left-50 z-[1] h-[600px] w-[900px] blur-[20px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(36,74,128,0.32) 0%, transparent 65%)",
        }}
      />

      {/* Camera annotation — the single ornament. Hidden on mobile, where
          a 375px viewport leaves no clear zone and it collides with the H1. */}
      <div className="absolute right-[6%] top-[21%] z-[6] hidden items-center md:right-[14%] md:top-[30%] md:flex">
        <span className="relative h-11 w-11 rounded-full border border-gold/85">
          <span className="absolute -inset-2 animate-ring-pulse rounded-full border border-gold/25" />
          <span className="absolute inset-[18px] rounded-full bg-gold shadow-[0_0_12px_#C9A961]" />
        </span>
        <span className="h-px w-7 bg-gradient-to-r from-gold/70 to-gold/20 md:w-16" />
        <span className="rounded-sm border border-gold/30 bg-ink/70 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
          {hero.annotation.id}
          <b className="mt-0.5 block text-[9px] font-normal text-white/55">
            {hero.annotation.spec}
          </b>
        </span>
      </div>

      <Container className="relative z-[5]">
        <Reveal>
          <EyebrowPill className="mb-7">{hero.eyebrow}</EyebrowPill>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-[16ch] text-display text-white text-balance">
            {hero.titleLead}
            <br />
            <span className="text-gold">{hero.titleGold}</span>
          </h1>
        </Reveal>

        <div className="mt-11 grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
          <div className="hidden md:block" />
          <Reveal delay={0.16}>
            <div>
              <p className="mb-6 max-w-[40ch] text-body-lg text-white/[0.78]">
                {hero.lead}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href={telHref}
                  variant="gold"
                  className="tabular-nums"
                  aria-label={`Call Sapphire Security at ${site.phone.display}`}
                  icon={
                    <Phone className="h-[15px] w-[15px]" strokeWidth={2.4} />
                  }
                >
                  Call {site.phone.display}
                </ButtonLink>
                <ButtonLink
                  href="#system"
                  variant="ghost"
                  icon={
                    <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.4} />
                  }
                >
                  See how Sapphire works
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.24}>
          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-wrap gap-x-7 gap-y-3">
              {hero.badges.map((badge, i) => {
                const Icon = BADGE_ICONS[i];
                return (
                  <span
                    key={badge}
                    className="flex items-center gap-2.5 text-body-xs font-medium text-white/[0.72]"
                  >
                    <Icon className="h-[15px] w-[15px] text-gold" strokeWidth={2} />
                    {badge}
                  </span>
                );
              })}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
              {hero.coord}
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
