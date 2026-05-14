/**
 * /security page content. Mixed audience: homeowners + businesses.
 * Voice rules from CLAUDE.md / DESIGN.md (no em-dashes, banned words, etc).
 *
 * Tagline for this page: "Smart. Secure. Sapphire."
 */
import type { ScopeCalloutData } from "@/components/primitives";

export interface ServiceSectionData {
  id: string;
  anchorLabel: string;
  eyebrow: string;
  title: string;
  paragraphs: [string, string];
  features: string[];
  scope: ScopeCalloutData;
  trustNote?: string;
  /** When true, the section renders the gold-bordered Akuvox-emphasis variant. */
  featured?: boolean;
  badge?: string;
}

// 1. PAGE HERO
export const hero = {
  eyebrow: "Services — Security & Surveillance",
  // Recommended option. Alternates kept in the page-build report so we can swap
  // with a one-line edit before commit.
  title: "Security that works at 2 a.m.",
  tagline: "Smart. Secure. Sapphire.",
  lead:
    "Cameras, intercoms, intrusion detection, and access control. Engineered for visibility, sized to the property, installed clean.",
  ctaLabel: "Get a free site assessment",
} as const;

// 2. ANCHOR NAV — must match the `id` field on each ServiceSection below.
export const anchorNav = [
  { id: "surveillance", label: "Surveillance" },
  { id: "intercoms", label: "Intercoms" },
  { id: "intrusion", label: "Intrusion" },
  { id: "access", label: "Access" },
];

// 3-6. SERVICE SECTIONS
export const services: ServiceSectionData[] = [
  {
    id: "surveillance",
    anchorLabel: "Surveillance",
    eyebrow: "01 — Surveillance",
    title: "Cameras that see what others miss.",
    paragraphs: [
      "Modern IP cameras capture detail analog systems missed for decades. The right install puts identification at the entry, deterrence at the property line, and clean coverage in between.",
      "We size the system to the property. Two cameras done right beat eight cameras done wrong, every time.",
    ],
    features: [
      "4K IP capture with full color in total darkness",
      "Smart motion detection that filters wind and shadow",
      "Local NVR storage with optional offsite backup",
      "Mobile app with real-time alerts on demand",
    ],
    scope: {
      number: "01",
      label: "Typical deployment",
      items: [
        "4K IP cameras with 24/7 Full ColorView",
        "NVR recording with secure local storage",
        "Mobile app access from anywhere",
        "Smart motion detection with alert filtering",
        "Concealed wiring, professional finish",
      ],
    },
    trustNote:
      "We install Hikvision, Axis Communications, Hanwha Vision, Invid, Samsung, and Digital Watchdog systems.",
  },
  {
    id: "intercoms",
    anchorLabel: "Intercoms",
    eyebrow: "02 — Intercoms",
    title: "Akuvox certified. Authorized for the rest.",
    paragraphs: [
      "Most installers know one or two intercom systems and sell whatever fits. We are Akuvox certified, with cert #AKV-SC-98765 issued October 2024, and authorized for Aiphone, ButterflyMX, Comelit, and Mircom.",
      "That means you get the right system for the building, not the only system we know. Single-family homes, multi-tenant apartments, mixed-use buildings, retail entrances. We have wired all of them.",
    ],
    features: [
      "Video doorbells with smartphone notifications",
      "Multi-tenant cloud platforms (Akuvox, ButterflyMX)",
      "Smart lock and access control integration",
      "High-definition video with crystal-clear audio",
    ],
    scope: {
      number: "02",
      label: "Typical deployment",
      items: [
        "Video doorbells with smartphone access",
        "Multi-tenant cloud-based systems",
        "Smart lock integration",
        "Crystal-clear audio with HD video",
        "Brands: Aiphone, Akuvox, ButterflyMX, Comelit, Mircom",
      ],
    },
    featured: true,
    badge: "Akuvox Certified Installer",
  },
  {
    id: "intrusion",
    anchorLabel: "Intrusion",
    eyebrow: "03 — Intrusion",
    title: "Sensors that know the difference.",
    paragraphs: [
      "A motion sensor that triggers on every gust of wind is not security. It is a notification firehose that gets muted within a week.",
      "We install detection layered to the property. Glass break for the windows, motion with pet-immunity for the rooms, contacts for the doors. Tied to a smart hub you actually want to live with.",
    ],
    features: [
      "Motion sensors tuned for false-alarm reduction",
      "Door and window contact sensors",
      "Acoustic glass-break detection",
      "Professional monitoring as an option, not a default",
    ],
    scope: {
      number: "03",
      label: "Typical deployment",
      items: [
        "Motion sensors with pet-immunity options",
        "Door and window contact sensors",
        "Glass break detection",
        "Smart hub integration",
        "24/7 professional monitoring (optional)",
      ],
    },
  },
  {
    id: "access",
    anchorLabel: "Access",
    eyebrow: "04 — Access Control",
    title: "Doors that know who's there.",
    paragraphs: [
      "Access control is the quiet half of security. Done right, it just works. The cleaning crew gets in Tuesday morning. The delivery driver does not. The audit trail is there if you ever need it.",
      "We tie access control into the camera and intercom system so one decision plays across the whole property. No three different apps. No three different passwords. One system you actually use.",
    ],
    features: [
      "Keyless entry by PIN, card, or smartphone credential",
      "Biometric options for high-security locations",
      "Multi-door management from a single dashboard",
      "Schedule-based permissions for vendors and staff",
    ],
    scope: {
      number: "04",
      label: "Typical deployment",
      items: [
        "Keyless entry (PIN / card / mobile credentials)",
        "Biometric access (fingerprint / face)",
        "Multi-door management",
        "Access logs and audit trails",
        "Schedule-based permissions",
      ],
    },
  },
];

// 8. FINAL CTA — page-specific copy (different from Home page)
export const finalCta = {
  eyebrow: "Site assessment",
  title: "Walk the property with us.",
  body:
    "We come on site, look at the lines of approach, the entry points, and the existing wiring. Then we write you a fixed quote. No subscriptions, no junior salesperson.",
} as const;
