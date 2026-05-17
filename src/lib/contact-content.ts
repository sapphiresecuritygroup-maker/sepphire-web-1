/**
 * /contact page content. Conversion-focused: tel/sms/mailto + hours + coverage.
 *
 * Approved decisions:
 *   D1: Ink hero (override prompts.md §1 Paper) — rhythm consistency
 *   D2: Editorial tap-target blocks for Call/Text/Email (not XL buttons)
 *   D3: No contact form — direct contact only, matches Sapphire positioning
 *
 * Voice rules from CLAUDE.md / DESIGN.md:
 *   - No em-dashes. Use commas, periods, colons.
 *   - Banned: solutions, cutting-edge, state-of-the-art, leverage, best-in-class, guaranteed.
 *   - Embrace: built, installed, real, clean, local, Connecticut, certified, owner-led.
 */

import { Mail, MessageSquare, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// 1. PAGE HERO
export const hero = {
  eyebrow: "Contact — Sapphire Security",
  // Direct callback to the slogan "Solid as Sapphire. Secure as Stone."
  title: "Let's build something solid.",
  lead:
    "Free site assessment. Honest quote. A real person on the phone. No pressure, no upsells, no hold music.",
} as const;

// 2. CONTACT METHODS — three editorial tap-target blocks (D2).
export interface ContactMethod {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  note?: string;
}

export const contactMethods: ContactMethod[] = [
  {
    icon: Phone,
    label: "Call",
    value: "(203) 667-1564",
    href: "tel:+12036671564",
    note: "Fastest response. Real person, usually same day.",
  },
  {
    icon: MessageSquare,
    label: "Text",
    value: "(203) 667-1564",
    href: "sms:+12036671564",
    note: "Send a photo of the property or the install you have now.",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sapphiresecuritygroup@gmail.com",
    href: "mailto:sapphiresecuritygroup@gmail.com",
    note: "For drawings, specs, or scope documents.",
  },
];

// 2b. OFFICE HOURS — editorial list with tabular-nums for alignment.
export const officeHours = {
  eyebrow: "Office hours",
  schedule: [
    { day: "Mon–Fri", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  always: { day: "Always", time: "24/7 emergency response" },
  footnote: "After-hours emergency service available statewide.",
} as const;

// 3. COVERAGE — same data as home, different framing for /contact.
//    Reuses the shared CoverageBlock primitive with /contact-specific eyebrow.
export const coverage = {
  eyebrow: "02 — Service area",
  title: "Proudly serving all of Connecticut.",
  subtext:
    "From Fairfield County to the Quiet Corner. If you do not see your town, call us. We probably cover it.",
  ctaLabel: "Check coverage for your address",
  counties: [
    "Fairfield",
    "Hartford",
    "Litchfield",
    "Middlesex",
    "New Haven",
    "New London",
    "Tolland",
    "Windham",
  ],
} as const;

// 4. WHAT TO EXPECT — 3-step editorial block, same pattern as WhySapphire.
export const whatToExpect = {
  eyebrow: "03 — What to expect",
  title: "Here is what happens when you reach out.",
  intro:
    "No mystery process, no sales funnel, no automated reply that says we will get back to you in two business days.",
  steps: [
    {
      number: "01",
      title: "We answer.",
      body:
        "Usually same day. We ask what you have, what you want, and what is keeping you up about it. Five minutes on the phone tells us most of what we need to know.",
    },
    {
      number: "02",
      title: "We walk the property.",
      body:
        "Free site assessment, on your schedule. We see what you see, then design from there. No quote written from a satellite view.",
    },
    {
      number: "03",
      title: "We send a quote.",
      body:
        "Honest line items, no upsells, no pressure to sign that day. You decide if it is right for you. If it is not, we tell you that too.",
    },
  ],
} as const;

// 5. FINAL CTA — shared FinalCta primitive: titleLead + gold payoff span.
export const finalCta = {
  eyebrow: "Solid as Sapphire. Secure as Stone.",
  titleLead: "Ready",
  titleGold: "when you are.",
  body:
    "Free site assessment. Honest quote. A real person on the phone. That is the whole pitch.",
} as const;
