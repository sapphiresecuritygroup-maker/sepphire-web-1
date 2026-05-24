/**
 * Home page content — E3 "Cinematic Engineering".
 *
 * Voice rules (CLAUDE.md / DESIGN.md):
 *   - No em-dashes. Commas, periods, colons.
 *   - Banned: solutions, cutting-edge, state-of-the-art, leverage, best-in-class.
 *   - Embrace: built, installed, real, clean, local, Connecticut, certified.
 *
 * Copy is ported verbatim from the approved E3 mockup (variant-E3-masterpiece).
 */

// 1. HERO
export const hero = {
  eyebrow: "№ 01 · Security · Low Voltage · Maintenance",
  // "Stone." renders gold.
  titleLead: "Solid as Sapphire.",
  titleGold: "Secure as Stone.",
  lead:
    "Akuvox certified installer of security, intercoms, and structured cabling. Ten years in the trade, now serving all of Connecticut. You call, we pick up.",
  badges: [
    "Akuvox Certified",
    "24/7 Service",
    "Since 2016",
    "All of Connecticut",
  ],
  coord: "41.5°N / 73.0°W · Fairfield County",
  annotation: { id: "CAM-01 · EAVE", spec: "4K · COLORVIEW · LIVE" },
} as const;

// 2. SYSTEM / ARCHITECTURE
export const system = {
  eyebrow: "Fig. 02 · Sapphire.System",
  titleLead: "One install.",
  titleGold: "Every component, accounted for.",
  deck:
    "Cameras to PoE switch to NVR to router to cloud and your phone. Built clean, labeled, and documented. Every node photographed at handoff, so a service call takes minutes, not hours.",
  stageTag: "ARCHITECTURE OVERVIEW · 16 NODES · LIVE",
} as const;

// 3. COUNTER — instrument panel
export const counters = [
  {
    label: "Years in service",
    value: "10",
    unit: "yr",
    desc: "In the trade since 2016. Sol still picks up the phone.",
  },
  {
    label: "CT counties",
    value: "8",
    unit: "/8",
    desc: "Fairfield to the Quiet Corner. Every county on the route.",
  },
  {
    label: "Availability",
    value: "24",
    unit: "/7",
    desc: "Emergency response any time. 365 days a year.",
  },
  {
    label: "Akuvox cert.",
    value: "№",
    unit: "98765",
    desc: "Cert #AKV-SC-98765, issued October 2024.",
  },
] as const;

// 4. SERVICES
export const services = {
  eyebrow: "Fig. 03 · System Components",
  titleLead: "Three services.",
  titleGold: "One standard.",
  deck:
    "Every install is photographed and documented at handoff. Cables routed, labeled, dressed. Built like we would build it for our own home.",
  cards: [
    {
      idTag: "A · 01",
      partNumber: "P/N · CAM-4K-01",
      label: "A · Surveillance",
      title: "Security & Surveillance",
      body:
        "Smart 4K IP video, intercoms, intrusion detection, and access control. Built for clarity in daylight and confidence in the dark.",
      linkLabel: "See security & surveillance",
      href: "/security",
      viz: "camera" as const,
    },
    {
      idTag: "B · 02",
      partNumber: "P/N · RACK-12U",
      label: "B · Low Voltage",
      title: "Low Voltage & Cabling",
      body:
        "Cat6, Cat6a, fiber, network racks, and clean AV runs. Pre-wire that landlords, GCs, and homeowners trust to finish on spec.",
      linkLabel: "See low-voltage & cabling",
      href: "/low-voltage",
      viz: "rack" as const,
    },
    {
      idTag: "C · 03",
      partNumber: "P/N · SVC-24-7",
      label: "C · Maintenance",
      title: "Maintenance & Support",
      body:
        "Repair, retrofit, and ongoing service. Including the systems somebody else installed and walked away from.",
      linkLabel: "See maintenance & support",
      href: "/maintenance",
      viz: "service" as const,
    },
  ],
} as const;

// 5. COVERAGE
export const coverage = {
  eyebrow: "Fig. 04 · Service Area",
  titleLead: "All eight counties.",
  titleGold: "One technician.",
  deck:
    "From Fairfield County on the coast to the Quiet Corner inland. Every install is owner-led. Every county on the truck route.",
  counties: [
    { n: "01", name: "Fairfield", meta: "COAST" },
    { n: "02", name: "Hartford", meta: "CENTRAL" },
    { n: "03", name: "Litchfield", meta: "NW HILLS" },
    { n: "04", name: "Middlesex", meta: "RIVER" },
    { n: "05", name: "New Haven", meta: "SHORE" },
    { n: "06", name: "New London", meta: "SE" },
    { n: "07", name: "Tolland", meta: "NE" },
    { n: "08", name: "Windham", meta: "QUIET CNR" },
  ],
} as const;

// 6. AUDIENCES
export const audiences = {
  eyebrow: "Fig. 05 · Installation Scopes",
  titleLead: "Built for homeowners, contractors,",
  titleGold: "and businesses.",
  rows: [
    {
      num: "01",
      of: "/03",
      label: "For Homeowners",
      title: "Protect the family. Skip the tech headache.",
      paragraphs: [
        "We choose the right cameras for your property, run cable behind the wall, and finish the trim so the install looks like part of the architecture.",
        "On move-in day we walk you through the app, the doorbell, and the night view. You leave with a phone that knows your house.",
      ],
      chips: [
        "4K ColorView cameras",
        "Akuvox video doorbell",
        "Racked network closet",
        "Handoff walk-through",
      ],
      linkLabel: "What we install for homes",
      href: "/security",
      viz: "floorplan" as const,
      vizTag: "ISO · FLOOR PLAN",
    },
    {
      num: "02",
      of: "/03",
      label: "For Contractors",
      title: "A low voltage partner who shows up.",
      paragraphs: [
        "Pre-wire on the drawings, rough-in coordinated with the trades, trim out before the homeowner walks through. We work to the GC's schedule, not ours.",
        "Cleaner racks, labeled drops, and documented panels at handoff. The finish that earns repeat work without the punch list call back.",
      ],
      chips: [
        "Pre-wire to drawings",
        "Cat6a / fiber / coax",
        "Trade coordination",
        "Trim & commissioning",
      ],
      linkLabel: "What we install for contractors",
      href: "/low-voltage",
      viz: "gantt" as const,
      vizTag: "GANTT · BUILD SCHEDULE",
    },
    {
      num: "03",
      of: "/03",
      label: "For Businesses",
      title: "Scalable security and structured network.",
      paragraphs: [
        "Office, retail, multi-tenant, and light industrial. NVR systems sized to the property, access control wired to the door, and a network that holds under real load.",
        "We commission, document, and train staff. Then we stay on call so a failed reader on a Saturday is a phone call, not a Monday emergency.",
      ],
      chips: [
        "Multi-tenant NVR",
        "Door access control",
        "Structured network",
        "Staff training",
      ],
      linkLabel: "What we install for businesses",
      href: "/security",
      viz: "tower" as const,
      vizTag: "ISO · MULTI-TENANT",
    },
  ],
} as const;

// 6b. BRANDS — 6 cameras + 5 intercoms. Akuvox carries the certified badge.
//
// `logo` is a file in /public/logos/. When absent, the brand renders as a
// styled text wordmark. Four brands are text-fallback pending official logo
// files from the client (brand partner portals):
//   samsung    — provided .avif has a baked background, inverts to a white box
//   hikvision  — only the "HIK" icon glyph was web-sourceable, not the wordmark
//   butterflymx— only the circle mark was web-sourceable, not the wordmark
//   aiphone    — site serves logos via JS/CSS, no fetchable file
export interface Brand {
  name: string;
  logo?: string;
  certified?: boolean;
}
export interface BrandRow {
  label: string;
  brands: Brand[];
}

export const brands = {
  eyebrow: "Fig. 06 · Authorized Equipment",
  titleLead: "The brands we install,",
  titleGold: "and the one that certifies us.",
  deck:
    "Authorized installer for the camera and intercom brands Connecticut asks for by name. Akuvox certifies, trains, and audits our work.",
  rows: [
    {
      label: "Cameras",
      brands: [
        { name: "Hikvision" }, // TODO: official logo file
        { name: "Axis", logo: "axis.png" },
        { name: "Hanwha Vision", logo: "hanwha.png" },
        { name: "Invid", logo: "invid.png" },
        { name: "Samsung" }, // TODO: official transparent logo file
        { name: "Digital Watchdog", logo: "digital-watchdog.png" },
      ],
    },
    {
      label: "Intercoms",
      brands: [
        { name: "Aiphone" }, // TODO: official logo file
        { name: "Akuvox", logo: "akuvox.webp", certified: true },
        { name: "ButterflyMX" }, // TODO: official wordmark logo file
        { name: "Comelit", logo: "comelit.png" },
        { name: "Mircom", logo: "mircom.png" },
      ],
    },
  ] as BrandRow[],
} as const;

// 7. WHY SAPPHIRE — 4 commitments separated by hairlines, pull-quote between 2 and 3.
export const whySapphire = {
  eyebrow: "Fig. 07 · Operating Standard",
  titleLead: "Built like we would build it",
  titleGold: "for our own home.",
  deck:
    "Four commitments that shape every quote, every install, every service call. Not selling points. The way we work.",
  commitments: [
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
  ],
  pullQuote: "Real people. Real phone numbers. Real work.",
} as const;

// 8. TESTIMONIALS — placeholders. Replace at client handoff.
// Name pattern at handoff: "FIRSTNAME L." in caps. Location is the actual CT town.
export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  location: string;
}

export const testimonials = {
  eyebrow: "Fig. 08 · Field Reports",
  titleLead: "What Connecticut",
  titleGold: "says about the work.",
  items: [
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
    {
      // PLACEHOLDER — replace with real client quote at handoff
      quote:
        "Camera died on a Sunday night. I texted Sol, he talked me through it, and a replacement was on the wall Monday morning. That is the whole reason we stay.",
      name: "JENNIFER K.",
      role: "Homeowner",
      location: "Fairfield, CT",
    },
    {
      // PLACEHOLDER — replace with real client quote at handoff
      quote:
        "Our retail floor needed coverage that held up in court. Sapphire spec'd it, documented every angle, and the footage has been clean every time we needed it.",
      name: "ROBERT M.",
      role: "Retail Owner",
      location: "Danbury, CT",
    },
    {
      // PLACEHOLDER — replace with real client quote at handoff
      quote:
        "Twelve-unit building, old analog cameras, no documentation. Sapphire retrofit the whole property to IP without tearing open a single wall. Tenants never noticed the work.",
      name: "PATRICIA L.",
      role: "Building Owner",
      location: "New Haven, CT",
    },
    {
      // PLACEHOLDER — replace with real client quote at handoff
      quote:
        "I have hired a lot of low voltage subs. Sapphire is the only one that shows up on the day they said, wires to the drawings, and leaves the site clean.",
      name: "STEVEN A.",
      role: "Builder",
      location: "Westport, CT",
    },
  ] as TestimonialItem[],
} as const;

// 9. FINAL CTA
export const finalCta = {
  eyebrow: "№ 09 · Talk To Us",
  titleLead: "Talk to the person who",
  titleGold: "runs the company.",
  body:
    "Call or text Sol or Yonatan directly. We will walk through what you need and what it actually costs. No forms. No funnel. No call center.",
  phoneLine: "Available 24/7 · sapphiresecuritygroup@gmail.com",
} as const;
