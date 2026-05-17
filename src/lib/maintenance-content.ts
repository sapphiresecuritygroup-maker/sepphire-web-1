/**
 * /maintenance page content. "Service 03 — Maintenance & Support."
 * Audience: mixed homeowners + businesses with EXISTING systems that need
 * repair, modernization, or ongoing care.
 *
 * Voice rules (shared, see home-content.ts): no em-dashes, use commas /
 * periods / colons. Banned: solutions, cutting-edge, state-of-the-art,
 * leverage, best-in-class. Embrace: traced, fixed, documented, real, local.
 *
 * Page tagline: "We Don't Walk Away."
 */
import type { ServiceSectionData } from "./security-content";

// 1. PAGE HERO
export const hero = {
  eyebrow: "Service 03 — Maintenance & Support",
  // titleGold span renders gold: "keep it running."
  title: "Repair, retrofit, keep it running.",
  tagline: "We Don't Walk Away.",
  lead:
    "System troubleshooting, analog to digital retrofits, and preventative maintenance. For the systems we installed, and the ones somebody else did.",
  ctaLabel: "Book a system assessment",
} as const;

// 2. ANCHOR NAV — must match the `id` on each service below.
export const anchorNav = [
  { id: "repair", label: "Repair" },
  { id: "retrofit", label: "Retrofit" },
  { id: "plans", label: "Maintenance Plans" },
];

// 3-5. SERVICE SECTIONS. Reuses the ServiceSectionData shape so the same
// service-section primitive renders them. `trustNote` carries the "Built for"
// audience line.
export const services: ServiceSectionData[] = [
  {
    id: "repair",
    anchorLabel: "Repair",
    eyebrow: "01 — Repair & Troubleshooting",
    title: "When the system stops, we trace it.",
    paragraphs: [
      "A camera goes dark, the intercom stops buzzing in, the app will not connect. Most of the time the fault is one bad cable, one failed port, or one setting, not the whole system.",
      "We trace the signal from the device back to the rack and find the actual break. You get a fixed quote on the fix, not a pitch to rip it all out.",
    ],
    features: [
      "Signal tracing from the device back to the rack",
      "Camera, intercom, NVR, and network faults",
      "Failed PoE ports, cabling, and power supplies",
      "Fixed-quote repairs, no rip-and-replace pitch",
    ],
    scope: {
      number: "01",
      label: "Typical service",
      items: [
        "On-site diagnostic and signal trace",
        "Fault isolated to the cable, port, or device",
        "Failed component repaired or replaced",
        "System retested end to end",
        "What failed and why, in writing",
      ],
    },
    trustNote:
      "Built for: Homeowners · Offices · Any property with a system that stopped working",
  },
  {
    id: "retrofit",
    anchorLabel: "Retrofit",
    eyebrow: "02 — Retrofit & Modernization",
    title: "Keep the wiring. Lose the blind spots.",
    paragraphs: [
      "Older analog systems still pull a picture, just not one that identifies anyone. The good news: the cable in your walls is often fine. The camera on the end of it is what aged out.",
      "We retrofit to IP and 4K, reuse the runs that test clean, and replace only what the upgrade actually needs. Current coverage, without reopening every wall.",
    ],
    features: [
      "Analog to IP and 4K camera upgrades",
      "Existing coax and Cat5e reused where it tests clean",
      "NVR and recorder upgrades with more storage",
      "Phased upgrades to spread the cost",
    ],
    scope: {
      number: "02",
      label: "Typical service",
      items: [
        "Audit of existing cameras, cable, and recorder",
        "Cable tested for reuse before anything is pulled",
        "IP cameras and NVR sized to the property",
        "Mobile app set up and handed over",
        "Old equipment removed and disposed of",
      ],
    },
    trustNote:
      "Built for: Aging analog systems · Properties mid-renovation · Coverage that no longer identifies",
  },
  {
    id: "plans",
    anchorLabel: "Maintenance Plans",
    eyebrow: "03 — Maintenance Plans",
    title: "Caught before it fails.",
    paragraphs: [
      "Cameras drift out of focus, drives fill up, firmware falls behind. None of it announces itself. The system just quietly stops protecting you, until the day you need footage and there is none.",
      "A maintenance plan puts the system on a schedule. We check it on a cadence, so the small problems get found on our visit, not on your worst day.",
    ],
    features: [
      "Scheduled visits on a quarterly cadence",
      "Firmware, passwords, and config backups kept current",
      "Lens cleaning, IR, and mount checks",
      "Storage health and recording-retention audits",
    ],
    scope: {
      number: "03",
      label: "Typical service",
      items: [
        "Q1: firmware, password rotation, config backup",
        "Q2: lens cleaning, IR, mount and seal checks",
        "Q3: drive health and retention audit",
        "Q4: full system audit and written report",
        "Priority response between scheduled visits",
      ],
    },
    trustNote:
      "Built for: Businesses · Rental properties · Anyone who cannot afford missing footage",
  },
];

// 5b. SERVICE CADENCE — drives the quarterly "Service Cadence" visual.
export const cadence = [
  {
    q: "Q1",
    focus: "Firmware + backups",
    detail: "Patches applied, passwords rotated, config backed up.",
  },
  {
    q: "Q2",
    focus: "Lens, IR, mounts",
    detail: "Optics cleaned, IR checked, hardware reseated and sealed.",
  },
  {
    q: "Q3",
    focus: "Storage health",
    detail: "Drive health data pulled, recording retention audited.",
  },
  {
    q: "Q4",
    focus: "Full system audit",
    detail: "End-to-end audit handed back as a written report.",
  },
] as const;

// 6. DIFFERENTIATOR — "The system someone else walked away from."
// Rendered in the amber "Service Record" treatment.
export const takeover = {
  pill: "Service Record · Case File",
  status: "Active",
  heading: "The system someone else walked away from.",
  sub: "No installer to call. No drawings. Three brands and a closet of unlabeled cable. We take it from here.",
  narrative:
    "Plenty of systems get installed and then orphaned. The installer moved on, went out of business, or never left a single label behind. You are left with hardware you own but cannot service, and nobody who will answer for it. Sapphire adopts those systems. We learn the install, document it properly, fix what is failing, and put our name on keeping it running.",
  // Locked in-visual tagline.
  tagline: "Inherited chaos in, owner's record out.",
  checklist: [
    "Walk and map every node, then label both ends",
    "Produce the as-built drawing that never existed",
    "Log credentials, firmware, and warranty status",
    "Hand back one owner's record, and a number that answers",
  ],
} as const;

// 8. PROOF TILES — light-field service-credibility row.
// NOTE: the "12-month" workmanship-warranty term is a proposed standard;
// confirm the actual term with the client (Sol) before launch.
export const proofStats = [
  {
    value: "Same week",
    label: "Service response",
    support:
      "You call, we pick up. Most service calls are scheduled within the week.",
  },
  {
    value: "12-month",
    label: "Workmanship warranty",
    support: "Every repair we make is warrantied for a full year. In writing.",
  },
  {
    value: "Any installer",
    label: "Brand-agnostic service",
    support:
      "We service and document systems no matter who originally put them in.",
  },
] as const;

// 9. FINAL CTA
export const finalCta = {
  eyebrow: "System assessment",
  titleLead: "Inherited a system.",
  titleGold: "Let's make it yours.",
  body: "We start with an assessment: what is installed, what is failing, and what it takes to make it right. One visit, a clear writeup, a fixed quote. Then it runs, and it stays that way.",
} as const;
