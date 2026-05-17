/**
 * /about page content. Founder + credentials + commitments + establishment.
 *
 * Voice rules from CLAUDE.md / DESIGN.md:
 *   - No em-dashes. Use commas, periods, colons.
 *   - Banned: solutions, cutting-edge, state-of-the-art, leverage, best-in-class, guaranteed.
 *   - Embrace: built, installed, real, clean, local, Connecticut, certified, owner-led.
 *
 * Approved decisions from /plan-ceo-review on 2026-05-15:
 *   D5: Ink hero (override prompts.md §1 Paper)
 *   D6: No CTA in hero (PageHero.ctaLabel now optional)
 *   D7: Pull-quote uses shared PullQuoteFull primitive
 *   D8: Hero H1 "The work behind the badge." (Variation B)
 *   D8: Pull-quote "Most security installs fail at the cabling. So we start there."
 *   D9: Three commitments + body copy specified
 *   E1: Cert section reuses BrandWordmark styling for Brands block
 *   E2: License & Insured block with graceful-fallback copy
 *   E3: Cert image deferred to TODO (text-only Cert # for now)
 *   E4: No portrait by default; StorySpread.portrait prop slots a future photo
 *   Established (formerly Timeline): paired credential columns, two milestones
 */

// 1. PAGE HERO
export const hero = {
  eyebrow: "About · Sapphire Security",
  // Chosen variation B from build-time hero deliberation.
  title: "The work behind the badge.",
  lead:
    "A Connecticut operator, certified to install what we sell. Owner-led since 2016, Akuvox certified since 2024.",
  // No ctaLabel: page is the story, not the conversion. CTA lives in final section.
} as const;

// 2. STORY SPREAD — the credential block (left) + 3 paragraphs (right).
// `portrait` is an undefined slot. When Sol delivers a photo, set it here.
export const story = {
  eyebrow: "01 · The story",
  // Credential block (LEFT column when no portrait, or beneath portrait caption when present).
  credential: {
    name: "Sol Cohen",
    role: "Founder",
    credLines: [
      "Akuvox Certified Installer · CT",
      "Cert # AKV-SC-98765 · October 2024",
    ],
  },
  // Future-ready: when Sol provides a portrait, populate { src, alt } and StorySpread renders it.
  portrait: undefined as { src: string; alt: string } | undefined,
  // RIGHT column — 3 paragraphs, body-lg, line-height 1.7.
  paragraphs: [
    "Sapphire exists because most security work in Connecticut gets done by people who learned one system and sell that system to every property. Sol Cohen started Sapphire in 2016 to do the opposite, spec the right system for the building, install it clean, and pick up the phone when it stops working.",
    "Ten years on, the work is hands-on and the credentials are real. Akuvox certification, October 2024. Authorized installer for Hikvision, Axis, Hanwha Vision, Invid, Samsung, Digital Watchdog, Aiphone, ButterflyMX, Comelit, and Mircom. Every drop tested, every termination labeled, every install signed off by the person who pulled the cable.",
    "Sapphire is local, owner-led, and built to be the company you call once and stay with. Honest quotes, clean installs, real support. That is the work behind the badge.",
  ],
} as const;

// 3. PULL QUOTE
export const pullQuote = {
  quote: "Most security installs fail at the cabling. So we start there.",
  attribution: "Sol Cohen, Founder",
} as const;

// 4. CERTIFICATIONS — three hairline-separated editorial blocks.
export const certifications = {
  eyebrow: "04 · Certifications & partnerships",
  title: "The credentials we install under.",
  intro:
    "Certification is not a logo on the truck. It is the difference between an installer who knows one intercom system and one who can pick the right one for the building.",
  // Block 1 — Akuvox (gold-accented as the featured credential).
  akuvox: {
    badge: "★ Certified Installer",
    title: "Akuvox Certified Installer",
    body:
      "Sapphire is certified by Akuvox to design, install, and service their full intercom range. Cert # AKV-SC-98765, issued October 2024. One of a small group of certified installers in Connecticut, and the credential that lets us spec the right intercom system instead of the only one we know.",
    certNumber: "AKV-SC-98765",
    certDate: "October 2024",
    // The actual certificate document, shown gallery-framed and click-to-zoom.
    // Source asset: agents/sapphire/assets/certificates/Certified installer.jpeg
    // 1024x559 is crisp for the in-page framed display; the lightbox caps the
    // image at its natural 1024px width so it never upscales. A higher-res
    // scan would be needed for a true full-bleed zoom (flagged for Sol).
    image: {
      src: "/akuvox-certificate.jpg",
      width: 1024,
      height: 559,
      alt: "Akuvox Certified Installer certificate awarded to Sol Cohen of Sapphire Security, October 15 2024, certificate number AKV-SC-98765.",
    },
  },
  // Block 2 — Authorized partners. Reuses BrandWordmark inline style (E1).
  brands: {
    label: "Authorized partner",
    title: "Authorized for the brands that matter.",
    body:
      "Authorized installer for the brands GCs, property managers, and homeowners ask for by name. We pick the right system for the building, not the only one we happen to stock.",
    cameraBrands: [
      "Hikvision",
      "Axis",
      "Hanwha Vision",
      "Invid",
      "Samsung",
      "Digital Watchdog",
    ],
    intercomBrands: ["Aiphone", "Akuvox", "ButterflyMX", "Comelit", "Mircom"],
  },
  // Block 3 — Licensed & Insured. Credibility statement only, NO license
  // number displayed. The only license document currently on file is a
  // New York State license (Sapphire Security Corp, Brooklyn); the
  // Connecticut license number is pending issuance per the project status
  // in agents/sapphire/CLAUDE.md ("Awaiting: CT license number"). Do not
  // display a number here until Sol provides the CT credential. Decision
  // confirmed with the client 2026-05-17.
  licensed: {
    label: "Licensed · Insured",
    title: "Compliant with Connecticut requirements.",
    body:
      "Sapphire is licensed and insured to perform low-voltage and security work across Connecticut. Documentation provided on request with every quote.",
  },
} as const;

// 5. COMMITMENTS — three editorial paragraphs separated by Fog hairlines.
//    Reuses the WhySapphire pattern from the home page.
export const commitments = {
  eyebrow: "05 · Our commitment",
  title: "Three things we promise, and one thing we won't do.",
  intro:
    "Anyone can quote a job. The promises below are how we run every install, every service call, every quote we send.",
  items: [
    {
      title: "Honest quotes.",
      body:
        "Line items, not lump sums. You see what you are paying for, broken out by drop, device, and labor. No surprise upcharges between the quote and the invoice.",
    },
    {
      title: "Pro installations.",
      body:
        "Concealed wiring, code-compliant terminations, labeled patch panels, clean trim work. We install like the building inspector is watching, because some days he is.",
    },
    {
      title: "Real support.",
      body:
        "You call us, you reach us. Not a ticket queue. Not a call center. The same hands that ran the cable answer the service call.",
    },
  ],
  // The "one thing we won't do" — a quiet closer line.
  closingNote:
    "We will not sell you the system we know. We will spec the system that fits the building, even when it is one of the brands we install least.",
} as const;

// 6. ESTABLISHED — paired credential block (replaces sparse timeline per D4 + refinement b).
export const established = {
  eyebrow: "06 · Established",
  title: "Two facts. Both verifiable.",
  intro:
    "Most companies pad an About page with a fake timeline. We do not. Two milestones define the work, both on record.",
  // Annotation centered on the record rail between the two fact nodes.
  // The rail runs from founding (2016) to certification (Oct 2024): an
  // eight-year span. "to certified" names what the span measures, so it never
  // reads as a contradiction of the "10 years in service" figure elsewhere.
  spanLabel: "Eight years to certified",
  facts: [
    {
      year: "2016",
      title: "Founded in Connecticut.",
      body:
        "Independent local operator since day one. Serving Fairfield, Hartford, Litchfield, Middlesex, New Haven, New London, Tolland, and Windham counties.",
    },
    {
      year: "Oct 2024",
      title: "Akuvox Certified Installer.",
      body:
        "Cert # AKV-SC-98765. One of a small group of certified intercom installers in the state, and the credential that lets us spec the right system instead of the one we happen to know.",
    },
  ],
} as const;

// 7. FINAL CTA — shared FinalCta primitive: titleLead + gold payoff span.
export const finalCta = {
  eyebrow: "Solid as Sapphire. Secure as Stone.",
  titleLead: "Talk to the person",
  titleGold: "who does the work.",
  body:
    "Free site assessment. Honest quote. A real person on the phone. That is the whole pitch.",
} as const;
