import { Mail, MessageSquare, Phone } from "lucide-react";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Hairline,
  Reveal,
} from "@/components/primitives";
import { mailHref, site, smsHref, telHref } from "@/lib/site";

/**
 * Closing emphasis section, shared across pages. Dark Ink surface (one of the
 * two allowed dark sections per DESIGN.md — the other is the Home hero).
 *
 * Always renders the full phone number at display weight as the unmissable
 * fallback contact. Eyebrow / title / body are page-specific and passed in.
 */
interface FinalCtaProps {
  eyebrow: string;
  title: string;
  body: string;
  /** Optional override for the "phone tagline" caption under the big number. */
  phoneCaption?: string;
}

export function FinalCta({
  eyebrow,
  title,
  body,
  phoneCaption = "24/7 emergency response · All of Connecticut",
}: FinalCtaProps) {
  return (
    <section className="bg-ink text-white">
      <Container>
        <div className="py-32 md:py-48">
          <Reveal>
            <div className="max-w-prose">
              <Eyebrow tone="gold">{eyebrow}</Eyebrow>
              <h2 className="mt-6 text-h2-m md:text-h2 text-white text-balance">
                {title}
              </h2>
              <Hairline tone="gold" className="mt-8" />
              <p className="mt-8 text-body-lg text-white/75">{body}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={telHref}
                surface="dark"
                size="lg"
                className="tabular-nums"
                aria-label={`Call Sapphire Security at ${site.phone.display}`}
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                Call {site.phone.display}
              </ButtonLink>
              <ButtonLink
                href={smsHref}
                surface="dark"
                variant="secondary"
                size="lg"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={2} />
                Text us
              </ButtonLink>
              <ButtonLink
                href={mailHref}
                surface="dark"
                variant="secondary"
                size="lg"
              >
                <Mail className="h-4 w-4" strokeWidth={2} />
                Email
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-24 md:mt-32 border-t border-white/10 pt-12">
              <p className="text-micro uppercase tracking-eyebrow text-mist">
                Or just dial the number
              </p>
              <a
                href={telHref}
                className="mt-6 inline-block text-[40px] md:text-[64px] font-semibold leading-none tracking-tight tabular-nums text-white hover:text-fog transition-colors"
              >
                {site.phone.display}
              </a>
              <p className="mt-6 text-body-sm text-mist">{phoneCaption}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
