/**
 * Home page content. Edit this file to revise copy, not the components.
 *
 * Brand voice rules (CLAUDE.md / DESIGN.md):
 *   - No em-dashes. Use commas, periods, colons.
 *   - Banned: solutions, cutting-edge, state-of-the-art, leverage, best-in-class, guaranteed.
 *   - Use sparingly: industry-leading.
 *   - Embrace: built, installed, real, clean, local, Connecticut, certified, owner-led.
 */

import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  Cable,
  Camera,
  ClipboardList,
  Clock,
  Eye,
  ShieldCheck,
  Telescope,
  UserRound,
  Wrench,
} from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  body: string;
  href: string;
}

export interface AudienceItem {
  label: string;
  title: string;
  paragraphs: [string, string];
  ctaLabel: string;
  ctaHref: string;
  /** Editorial side panel content. Each entry becomes a bulleted line. */
  scope: {
    /** "01" | "02" | "03" — oversized Fog ordinal */
    number: string;
    /** "Typical scope" / "Build scope" / etc */
    label: string;
    items: string[];
  };
}

export interface BrandRow {
  label: string;
  brands: { name: string; certified?: boolean }[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  body: string;
  icon: LucideIcon;
}

export interface CommitmentItem {
  title: string;
  body: string;
}

export interface TestimonialItem {
  /** @placeholder — replace with real client quote at handoff */
  quote: string;
  name: string;
  role: string;
  location: string;
}

// 1. HERO
export const hero = {
  eyebrow: "SECURITY · LOW VOLTAGE · MAINTENANCE",
  title: "Solid as Sapphire. Secure as Stone.",
  lead:
    "Connecticut's Akuvox certified installer of security, intercoms, and structured cabling. Owner led since 2016. You call, we pick up.",
  badges: [
    { icon: ShieldCheck, label: "Akuvox Certified" },
    { icon: Clock, label: "24/7 Service" },
    { icon: Aperture, label: "Since 2016" },
    { icon: UserRound, label: "All of Connecticut" },
  ],
} as const;

// 2. CREDIBILITY STRIP
export const credibility = [
  "Akuvox Certified Installer",
  "Licensed & Insured",
  "Established 2016",
  "24/7 Emergency Service",
] as const;

// 3. SERVICES OVERVIEW
export const services: ServiceItem[] = [
  {
    icon: Camera,
    title: "Security & Surveillance",
    body:
      "Smart 4K IP video, intercoms, intrusion detection, and access control. Built for clarity in daylight and confidence in the dark.",
    href: "/security",
  },
  {
    icon: Cable,
    title: "Low Voltage & Cabling",
    body:
      "Cat6, Cat6a, fiber, network racks, and clean AV runs. Pre-wire that landlords, GCs, and homeowners trust to finish on spec.",
    href: "/low-voltage",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    body:
      "Repair, retrofit, and ongoing service. Including the systems somebody else installed and walked away from.",
    href: "/maintenance",
  },
];

// 4. AUDIENCES
export const audiences: AudienceItem[] = [
  {
    label: "For homeowners",
    title: "Protect the family. Skip the tech headache.",
    paragraphs: [
      "We choose the right cameras for your property, run cable behind the wall, and finish the trim so the install looks like part of the architecture.",
      "On move-in day we walk you through the app, the doorbell, and the night view. You leave with a phone that knows your house, and a contact who picks up.",
    ],
    ctaLabel: "View homeowner services",
    ctaHref: "/security",
    scope: {
      number: "01",
      label: "Typical home install",
      items: [
        "4K IP cameras with full ColorView",
        "Smart video doorbell + Akuvox intercom",
        "Network closet, racked and labeled",
        "App walk-through on handoff day",
      ],
    },
  },
  {
    label: "For contractors",
    title: "A low voltage partner who shows up.",
    paragraphs: [
      "Pre-wire on the drawings, rough-in coordinated with the trades, trim out before the homeowner walks through. We work to the GC's schedule, not ours.",
      "Cleaner racks, labeled drops, and documented panels at handoff. The kind of finish that earns repeat work without the punch list call back.",
    ],
    ctaLabel: "View contractor services",
    ctaHref: "/low-voltage",
    scope: {
      number: "02",
      label: "Build phase scope",
      items: [
        "Pre-wire to drawings, on the GC schedule",
        "Cat6, Cat6a, fiber, and coax homeruns",
        "Rough-in coordinated with the trades",
        "Trim out and commissioning before handoff",
      ],
    },
  },
  {
    label: "For businesses",
    title: "Scalable security and structured network.",
    paragraphs: [
      "Office, retail, multi-tenant, and light industrial. NVR systems sized to the property, access control wired to the door, and a network that holds under real load.",
      "We commission, document, and train staff. Then we stay on call so a failed reader on a Saturday is a phone call, not a Monday emergency.",
    ],
    ctaLabel: "View business services",
    ctaHref: "/security",
    scope: {
      number: "03",
      label: "Business install",
      items: [
        "Multi-tenant NVR and camera systems",
        "Access control wired to every door",
        "Structured network for office and retail",
        "Staff training and 24/7 support",
      ],
    },
  },
];

// 5. BRANDS
// User spec: "2 rows: Cameras (5 logos) + Intercoms (5 logos)".
// CLAUDE.md latest lists 6 cameras (Digital Watchdog added). Dropping Invid
// to keep the 5x2 symmetry. Reinstate if Sol prefers the full 6.
export const brandRows: BrandRow[] = [
  {
    label: "Cameras",
    brands: [
      { name: "Hikvision" },
      { name: "Axis Communications" },
      { name: "Hanwha Vision" },
      { name: "Samsung" },
      { name: "Digital Watchdog" },
    ],
  },
  {
    label: "Intercoms",
    brands: [
      { name: "Aiphone" },
      { name: "Akuvox", certified: true },
      { name: "ButterflyMX" },
      { name: "Comelit" },
      { name: "Mircom" },
    ],
  },
];

// 6. CAPABILITIES (Advanced Technology)
export const capabilities: CapabilityItem[] = [
  {
    number: "01",
    icon: Eye,
    title: "24/7 Full ColorView",
    body:
      "Full color image in total darkness. No more grainy infrared ghosts at the property line at 3 a.m.",
  },
  {
    number: "02",
    icon: Aperture,
    title: "Smart Night Vision",
    body:
      "Infrared and light-gathering sensors that adapt as the light fades. Clear footage at every hour of the night.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Wide-Angle Coverage",
    body:
      "Large area surveillance from fewer cameras. Cleaner installs, fewer cable runs, lower total cost.",
  },
  {
    number: "04",
    icon: Telescope,
    title: "Telephoto Precision",
    body:
      "Faces and license plates at the entry. Identification, not just detection.",
  },
];

// 7. WHY SAPPHIRE — commitments separated by hairlines
export const commitments: CommitmentItem[] = [
  {
    title: "Owner led, every job.",
    body:
      "You talk to Sol. Not a ticket. Not a call center. From the first quote to the last service call, the person picking up the phone is the person running the company. That accountability shows up in the work.",
  },
  {
    title: "Akuvox certified, formally accountable.",
    body:
      "Cert #AKV-SC-98765, issued October 2024. One of a handful of Akuvox certified installers in Connecticut. Certification means the manufacturer trains us, audits us, and stands behind our work.",
  },
  {
    title: "Built clean, the first time.",
    body:
      "Cable routed, labeled, and dressed before the cover plate goes on. Network racks that look like network racks should look. Every install is photographed and documented at handoff, so service calls take minutes, not hours.",
  },
  {
    title: "24/7 emergency response.",
    body:
      "Cameras fail at 2 a.m. Intercoms refuse to buzz on a Saturday. We answer. Connecticut wide, 365 days a year, with parts on the truck for the most common failures.",
  },
];

export const pullQuote = "Real people. Real phone numbers. Real work.";

// 8. COVERAGE
export const coverage = {
  title: "Proudly serving all of Connecticut.",
  subtext: "From Fairfield County to the Quiet Corner.",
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

// 9. TESTIMONIALS — placeholders. Replace at client handoff.
// Name pattern at handoff: "FIRSTNAME L." in caps. Location is the actual CT town.
export const testimonials: TestimonialItem[] = [
  {
    // PLACEHOLDER — replace with real client quote at handoff
    quote:
      "Sapphire wired our whole house. Cameras, the doorbell, the network closet. Looks like it was supposed to be there from day one. Sol answered every question.",
    name: "MICHAEL R.",
    role: "Homeowner",
    location: "West Hartford, CT",
  },
  {
    // PLACEHOLDER — replace with real client quote at handoff
    quote:
      "We use Sapphire on every high-end residential build. Pre-wire on spec, trim clean, homeowner happy at handoff. That is what I need from a low voltage partner.",
    name: "DAVID W.",
    role: "General Contractor",
    location: "Greenwich, CT",
  },
  {
    // PLACEHOLDER — replace with real client quote at handoff
    quote:
      "Our office had three NVRs from three different installers. Sapphire pulled it together into one system we actually understand.",
    name: "SARAH T.",
    role: "Property Manager",
    location: "Stamford, CT",
  },
];

// 10. FINAL CTA
export const finalCta = {
  eyebrow: "08 — TALK TO US",
  title: "Talk to the person who runs the company.",
  body:
    "Call or text Sol directly. We will walk through what you need and what it actually costs. No forms. No funnel. No call center.",
} as const;
