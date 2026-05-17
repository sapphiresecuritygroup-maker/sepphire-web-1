/**
 * /low-voltage page content. Audience: contractors (GCs, builders, project
 * managers). Voice: technical, operational, industry vocabulary, brevity over
 * warmth. No homeowner-friendly explainers.
 *
 * Voice rules (CLAUDE.md / DESIGN.md):
 *   - No em-dashes. Commas, periods, colons.
 *   - Banned: solutions, cutting-edge, state-of-the-art, leverage, best-in-class.
 *   - Embrace: built, installed, real, clean, certified, inspection-ready.
 *
 * Tagline: "Precision Wiring. Proven Protection."
 */
import type { ServiceSectionData } from "./security-content";

// 1. PAGE HERO
export const hero = {
  eyebrow: "Services — Low Voltage & Cabling",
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
// so the same split layout can render them. The `trustNote` field is
// repurposed for the "Built for ..." audience line.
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

// 6. GC DOSSIER — heading copy for the §6 centerpiece.
export const dossier = {
  pill: "Dossier · GC Operations",
  title: "We land on your schedule, not in your way.",
  sub: "Pre-wire planned around the trades calendar, inspection-ready at every gate.",
  standardsTag: "6A · Compliance standards",
  workflowTag: "6B · Pre-wire workflow",
} as const;

// 6A. STANDARDS GRID — Block A of the GC dossier.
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

// 6B. PRE-WIRE WORKFLOW — Block B, rendered as the Pre-Wire Timeline Gantt.
//
// `axisStart` / `axisSpan` map each Sapphire phase onto the GC construction
// axis (Frame · Rough-in · Drywall · Finish · Close) as a 0-100 percentage,
// so the horizontal desktop Gantt and the vertical mobile spine read from the
// same source. `phase` is the short Gantt bar label; `station` is the mobile
// spine label; `detail` is the one-line description on the spine.
export const workflow = [
  {
    title: "Pre-wire on the trades schedule.",
    body:
      "We show up when framing is done and ceiling grid is up, not when drywall is closed. The GC sets the date; we land the cable plant before mud.",
    phase: "Pre-wire",
    station: "Pre-wire",
    detail: "Framing done, ceiling grid up. Cable plant landed before mud.",
    axisStart: 12,
    axisSpan: 30,
  },
  {
    title: "Rough-in inspection ready.",
    body:
      "Supports placed, fire-stops sealed, plates mounted. We meet the inspector at the rough-in walkthrough so the job moves to finish without surprises.",
    phase: "Rough-in inspection",
    station: "Rough-in inspection",
    detail: "Supports, fire-stops, plates. We meet the inspector at the gate.",
    axisStart: 34,
    axisSpan: 24,
  },
  {
    title: "Trim out before handoff.",
    body:
      "Devices installed, terminations tested, network live, AV commissioned. Punch list closed before the GC walks the property with the client.",
    phase: "Trim out",
    station: "Trim out",
    detail: "Devices in, terminations tested, network live, AV commissioned.",
    axisStart: 64,
    axisSpan: 22,
  },
  {
    title: "Documentation in the closeout package.",
    body:
      "Labeled patch panels, as-built drawings, equipment serial logs, warranty registrations. Everything the building manager needs on day one.",
    phase: "Closeout docs",
    station: "Closeout docs",
    detail: "As-builts, labels, serial logs, warranties. Day-one ready.",
    axisStart: 86,
    axisSpan: 12,
  },
] as const;

// GC construction milestones — the fixed axis the Sapphire phases map onto.
export const constructionAxis = [
  "Frame",
  "Rough-in",
  "Drywall",
  "Finish",
  "Close",
] as const;

// 8. PROOF TILES — light-field instrument row. The closeout-deliverable angle
// (what the GC receives), distinct from the §6B process timeline.
export interface ProofStat {
  value: string;
  label: string;
  desc: string;
}

export const proofStats: ProofStat[] = [
  {
    value: "100%",
    label: "Drops certified",
    desc: "Every run channel-tested to EIA/TIA-568, with Fluke DSX reports in the closeout package.",
  },
  {
    value: "As-built",
    label: "Drawings, every job",
    desc: "Labeled as-built drawings handed off with the keys. Day-one ready for the building manager.",
  },
  {
    value: "Both ends",
    label: "Every drop labeled",
    desc: "Patch panels and faceplates labeled at both ends. No mystery jacks.",
  },
];

// 9. FINAL CTA — dark bookend. Restructured to the shared FinalCta shape
// ({ eyebrow, titleLead, titleGold, body, phoneLine }) so the same component
// renders /low-voltage and /security. Copy intent preserved: get Sapphire on
// the schedule before drywall closes the walls.
export const finalCta = {
  eyebrow: "Pre-wire quote",
  titleLead: "Before drywall closes",
  titleGold: "the walls.",
  body:
    "Get Sapphire on the schedule before the rock goes up. We will price the pre-wire from the drawings and land the install on the GC's calendar.",
  phoneLine: "Connecticut wide · (203) 667-1564 · Trades schedule respected",
} as const;
