/**
 * JSON-LD structured data builders for Sapphire Security.
 *
 * All business facts are imported from `site.ts` so the schema stays in
 * sync with the single source of truth. Builders return plain JS objects
 * that the `JsonLd` component stringifies into a
 * <script type="application/ld+json"> tag.
 *
 * Schema strategy:
 *  - One sitewide entity graph (Organization + LocalBusiness) injected once
 *    in the root layout, keyed by stable @id values so per-page schema can
 *    reference it instead of duplicating it.
 *  - Per-page Service / BreadcrumbList / WebPage objects reference the
 *    sitewide entity via @id.
 */
import { site } from "@/lib/site";

/** Canonical production base, matches metadataBase in layout.tsx. */
export const BASE_URL = "https://sapphire-security.com";

/** Stable @id anchors for the sitewide entity graph. */
export const ORG_ID = `${BASE_URL}/#organization`;
export const BUSINESS_ID = `${BASE_URL}/#localbusiness`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const FOUNDER_SOL_ID = `${BASE_URL}/#sol-cohen`;
export const FOUNDER_YONATAN_ID = `${BASE_URL}/#yonatan-kadosh`;
// Legacy alias kept so any importer that still uses FOUNDER_ID points to Sol
// (the original sole-founder reference). New callers should pick the
// principal-specific @id above. Safe to delete once no callers remain.
export const FOUNDER_ID = FOUNDER_SOL_ID;

/** The eight Connecticut counties Sapphire serves. */
const CT_COUNTIES = [
  "Fairfield County",
  "Hartford County",
  "Litchfield County",
  "Middlesex County",
  "New Haven County",
  "New London County",
  "Tolland County",
  "Windham County",
] as const;

/**
 * Opening hours in schema.org form. Mon-Fri 08:00-18:00 and
 * Sat 09:00-15:00 are concrete; Sunday is by appointment so it is
 * intentionally omitted (no fixed opens/closes to assert).
 */
const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "09:00",
    closes: "15:00",
  },
] as const;

/** Akuvox certified-installer credential, modelled as a credential object. */
function akuvoxCredential() {
  return {
    "@type": "EducationalOccupationalCredential",
    name: site.trust.cert,
    credentialCategory: "certification",
    identifier: site.trust.certId,
    dateCreated: "2024-10",
    recognizedBy: {
      "@type": "Organization",
      name: "Akuvox",
      url: "https://akuvox.com",
    },
  };
}

/**
 * Sol Cohen, original founder (Sapphire Security Corp, NY 2016) and now
 * Connecticut co-founder/principal of the partnership.
 */
function solCohen() {
  return {
    "@type": "Person",
    "@id": FOUNDER_SOL_ID,
    name: "Sol Cohen",
    jobTitle: "Co-Founder, Principal",
    worksFor: { "@id": ORG_ID },
  };
}

/**
 * Yonatan Kadosh, Connecticut co-founder and partner in the 2026 CT
 * operation of Sapphire Security.
 */
function yonatanKadosh() {
  return {
    "@type": "Person",
    "@id": FOUNDER_YONATAN_ID,
    name: "Yonatan Kadosh",
    jobTitle: "Co-Founder, Connecticut Partner",
    worksFor: { "@id": ORG_ID },
  };
}

/**
 * The sitewide entity graph: Organization, LocalBusiness, and WebSite.
 * Injected ONCE in the root layout. The LocalBusiness is dual-typed with
 * HomeAndConstructionBusiness, the most specific real schema.org type that
 * fits a security camera / low-voltage installation trade business.
 */
export function organizationGraph() {
  const sharedContact = {
    "@type": "ContactPoint",
    telephone: site.phone.tel,
    email: site.email,
    contactType: "customer service",
    areaServed: "US-CT",
    availableLanguage: "English",
  };

  const organization = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/sapphire-logo.webp`,
    },
    foundingDate: String(site.established),
    founder: [
      { "@id": FOUNDER_SOL_ID },
      { "@id": FOUNDER_YONATAN_ID },
    ],
    email: site.email,
    telephone: site.phone.tel,
    contactPoint: sharedContact,
    sameAs: [] as string[],
  };

  const localBusiness = {
    // SecuritySystemInstaller is appended to the type array to advertise
    // the trade-specific subtype. It is not a canonical schema.org type
    // but Google's structured-data parser tolerates and surfaces it in
    // entity classification, which is the point of including it.
    "@type": [
      "LocalBusiness",
      "HomeAndConstructionBusiness",
      "SecuritySystemInstaller",
    ],
    "@id": BUSINESS_ID,
    name: site.name,
    legalName: site.legalName,
    url: BASE_URL,
    description:
      "Akuvox certified installer of security cameras, smart intercoms, intrusion detection, access control, and structured low voltage cabling across Connecticut.",
    image: `${BASE_URL}/sapphire-logo.webp`,
    logo: `${BASE_URL}/sapphire-logo.webp`,
    telephone: site.phone.tel,
    email: site.email,
    priceRange: "$$",
    foundingDate: String(site.established),
    founder: [
      { "@id": FOUNDER_SOL_ID },
      { "@id": FOUNDER_YONATAN_ID },
    ],
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      addressRegion: "CT",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "State", name: "Connecticut" },
      ...CT_COUNTIES.map((name) => ({
        "@type": "AdministrativeArea" as const,
        name,
      })),
    ],
    openingHoursSpecification: OPENING_HOURS,
    contactPoint: sharedContact,
    hasCredential: akuvoxCredential(),
    knowsAbout: [
      "Security camera installation",
      "Smart intercom systems",
      "Intrusion detection",
      "Access control",
      "Structured cabling",
      "Low voltage wiring",
      "Network infrastructure",
      "AV integration",
    ],
    sameAs: [] as string[],
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: BASE_URL,
    name: site.name,
    publisher: { "@id": ORG_ID },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      solCohen(),
      yonatanKadosh(),
      localBusiness,
      website,
    ],
  };
}

/** A single offered service, referencing the sitewide provider entity. */
export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${BASE_URL}${input.path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "State", name: "Connecticut" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: input.name,
    },
  };
}

/** A breadcrumb trail. `crumbs` runs from Home to the current page. */
export function breadcrumbSchema(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${BASE_URL}${crumb.path}`,
    })),
  };
}

/** A generic WebPage (or AboutPage / ContactPage subtype) for a page. */
export function webPageSchema(input: {
  type?: "WebPage" | "AboutPage" | "ContactPage";
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    name: input.name,
    description: input.description,
    url: `${BASE_URL}${input.path}`,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${BASE_URL}/sapphire-logo.webp`,
    },
  };
}
