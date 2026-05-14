/**
 * /low-voltage page content. Audience: contractors (GCs, builders, project
 * managers). Voice: technical, operational, industry vocabulary, brevity over
 * warmth. No homeowner-friendly explainers.
 *
 * Tagline: "Precision Wiring. Proven Protection."
 */
import type { ServiceSectionData } from "./security-content";

// 1. PAGE HERO
export const hero = {
  eyebrow: "Services — Low Voltage & Cabling",
  // Recommended option. Alternatives kept in the page report for one-line
  // swap before commit.
  title: "Pre-wire that lands inspection-ready.",
  tagline: "Precision Wiring. Proven Protection.",
  lead:
    "Structured cabling, network infrastructure, and AV integration for residential and commercial builds across Connecticut.",
  ctaLabel: "Request a pre-wire quote",
} as const;

// 2. ANCHOR NAV
export const anchorNav = [
  { id: "cabling", label: "Structured Cabling" },
  { id: "network", label: "Network" },
  { id: "av", label: "AV Integration" },
];

// 3-5. SERVICE SECTIONS. Reuses the ServiceSectionData shape from /security
// so the same ServiceSection primitive can render them. The `trustNote` field
// is repurposed for the "Built for ..." audience line.
export const services: ServiceSectionData[] = [
  {
    id: "cabling",
    anchorLabel: "Structured Cabling",
    eyebrow: "01 — Structured Cabling",
    title: "Cat6, Cat6a, fiber. Tested, terminated, labeled.",
    paragraphs: [
      "Voice, data, video, and control on the same cable plant. Homeruns to a properly sized MDF/IDF, terminated to spec, certified with a tester at handoff.",
      "We pull plenum where the code requires it and standard PVC where it does not. No mystery cable. No mystery jacks.",
    ],
    features: [
      "Cat6 and Cat6a copper, OM3/OM4 fiber, coax homeruns",
      "Certified terminations with cable tester reports",
      "Wall plates, faceplates, keystone modules to GC spec",
      "MDF/IDF buildout, rack mount, patch panels",
    ],
    scope: {
      number: "01",
      label: "Typical deployment",
      items: [
        "Cat6 / Cat6a copper drops to every device",
        "OM3 or OM4 fiber for backbone or long runs",
        "Plenum cable in return-air pathways",
        "Patch panels, keystone modules, faceplates",
        "Cable tester certification + reports at handoff",
      ],
    },
    trustNote:
      "Built for: New construction · Office buildouts · Multi-tenant residential",
  },
  {
    id: "network",
    anchorLabel: "Network",
    eyebrow: "02 — Network Infrastructure",
    title: "MDF to access point. Sized for real load.",
    paragraphs: [
      "Racks, switches, firewalls, and Wi-Fi APs spec'd to the building. We size the equipment to the number of users and the bandwidth profile, not to the lowest line item.",
      "Commercial-grade access points with proper coverage planning, not consumer routers stuffed in a closet. PoE budgeted, VLANs configured, guest network isolated.",
    ],
    features: [
      "Switches and PoE budgets sized to the device count",
      "Wi-Fi 6 / 6E APs with proper coverage planning",
      "VLAN configuration, guest isolation, firewall rules",
      "Rack mount, cable management, labeled patch panels",
    ],
    scope: {
      number: "02",
      label: "Typical deployment",
      items: [
        "Managed switches (24 / 48 / 96 port) on PoE+",
        "Wi-Fi 6 / 6E mesh, surveyed for coverage",
        "VLANs for voice, data, IoT, guest",
        "Firewall with site-to-site VPN option",
        "UPS protection at the MDF",
      ],
    },
    trustNote:
      "Built for: Office buildouts · Retail spaces · Multi-tenant buildings",
  },
  {
    id: "av",
    anchorLabel: "AV Integration",
    eyebrow: "03 — AV Integration",
    title: "Audio and video, wired into the building.",
    paragraphs: [
      "In-ceiling speakers, multi-zone audio, distributed video, conference room AV. Pre-wired to a central rack so the trim work hides the equipment, not the install effort.",
      "We coordinate with the AV designer or specify the gear ourselves. Either way the cable plant is right the first time and the racks come together at trim.",
    ],
    features: [
      "Multi-zone audio with in-ceiling and on-wall speakers",
      "Distributed HDMI, 4K matrix routing",
      "Conference room AV and digital signage",
      "Control wiring for shades, lighting, AV",
    ],
    scope: {
      number: "03",
      label: "Typical deployment",
      items: [
        "In-ceiling and on-wall speakers, multi-zone",
        "HDMI matrix and CAT extenders for video",
        "AV rack with cable management",
        "Control wiring for Lutron, Crestron, Savant",
        "Conference room and signage AV",
      ],
    },
    trustNote:
      "Built for: High-end residential · Conference rooms · Retail and hospitality",
  },
];

// 6a. STANDARDS GRID — Block A of the contractor-specific section
export const standards = [
  {
    number: "01",
    title: "EIA/TIA-568 compliant",
    body:
      "Commercial cabling standards on every drop. Every termination tested and reported.",
  },
  {
    number: "02",
    title: "Plenum-rated runs",
    body:
      "Code-compliant cable in return-air pathways, ducts, and risers. Inspector-ready.",
  },
  {
    number: "03",
    title: "J-hook pathways",
    body:
      "Clean, supported runs. Never zip-tied to ductwork, ceiling grid, or sprinkler pipe.",
  },
  {
    number: "04",
    title: "Labeling and as-builts",
    body:
      "Every drop labeled at both ends. As-built drawings handed off with the keys.",
  },
] as const;

// 6b. WORKFLOW BLOCKS — Block B of the contractor-specific section
export const workflow = [
  {
    title: "Pre-wire on the trades schedule.",
    body:
      "We show up when framing is done and ceiling grid is up, not when drywall is closed. The GC sets the date; we land the cable plant before mud.",
  },
  {
    title: "Rough-in inspection ready.",
    body:
      "Supports placed, fire-stops sealed, plates mounted. We meet the inspector at the rough-in walkthrough so the job moves to finish without surprises.",
  },
  {
    title: "Trim out before handoff.",
    body:
      "Devices installed, terminations tested, network live, AV commissioned. Punch list closed before the GC walks the property with the client.",
  },
  {
    title: "Documentation in the closeout package.",
    body:
      "Labeled patch panels, as-built drawings, equipment serial logs, warranty registrations. Everything the building manager needs on day one.",
  },
] as const;

// 7. FINAL CTA
export const finalCta = {
  eyebrow: "Pre-wire quote",
  // Recommended. Alternatives in the report.
  title: "Before drywall closes the walls.",
  body:
    "Get Sapphire on the schedule before the rock goes up. We will price the pre-wire from the drawings and land the install on the GC's calendar.",
} as const;
