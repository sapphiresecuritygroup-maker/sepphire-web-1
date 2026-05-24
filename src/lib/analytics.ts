/**
 * Analytics + conversion-tracking integration.
 *
 * Two providers wired through one set of NEXT_PUBLIC_* env vars:
 *   - Google Analytics 4 (GA4) for behavior + funnel
 *   - Google Ads conversion tracking for paid-search attribution
 *
 * Both load on the client only and only if their corresponding env var
 * is populated. When env vars are empty (development, preview branches
 * without analytics, or before the accounts are created) every helper
 * here is a no-op and no network requests fire. This lets the analytics
 * code ship before the GA4 / Google Ads accounts exist; the moment Sol
 * populates the env vars in Vercel, tracking goes live without a code
 * deploy.
 *
 * All four conversion actions (phone, sms, email, contact-page-view)
 * map to a separate Google Ads conversion Label so we can read them
 * independently in Ads' reporting. Conversion values are set in the
 * Google Ads UI on the conversion action itself, not here, so we never
 * have to redeploy when the values are tuned.
 */

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? "";
export const GADS_CONVERSION_ID =
  process.env.NEXT_PUBLIC_GADS_CONVERSION_ID ?? "";

/**
 * Per-conversion labels. Keyed by event name we fire client-side.
 * Empty string when unset (no conversion fires; GA4 event still fires).
 */
export const GADS_LABELS = {
  phone_call: process.env.NEXT_PUBLIC_GADS_LABEL_PHONE ?? "",
  sms_message: process.env.NEXT_PUBLIC_GADS_LABEL_SMS ?? "",
  email_click: process.env.NEXT_PUBLIC_GADS_LABEL_EMAIL ?? "",
  contact_page_view: process.env.NEXT_PUBLIC_GADS_LABEL_CONTACT_VIEW ?? "",
} as const;

export type ConversionEvent = keyof typeof GADS_LABELS;

/** True when GA4 (or Ads) is configured enough to send anything. */
export const analyticsEnabled = (): boolean => Boolean(GA4_ID);

/** Minimal gtag declaration — avoids pulling in @types/gtag. */
declare global {
  interface Window {
    // Window.dataLayer for gtag.js
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a generic GA4 event. Safe to call even when analytics is off
 * (becomes a no-op). Use `trackConversion` instead for events that
 * should ALSO send to Google Ads.
 */
export function trackEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params ?? {});
}

/**
 * Fire BOTH a GA4 event and (if Ads is configured) a Google Ads
 * conversion event for one of our four tracked actions.
 *
 * `link` is the destination URL (tel: / sms: / mailto: / page path);
 * passed to GA4 as `link_url` so we can audit which exact links converted.
 */
export function trackConversion(
  event: ConversionEvent,
  link?: string,
): void {
  if (typeof window === "undefined" || !window.gtag) return;

  // GA4 event always fires when GA4 is on, regardless of Ads config.
  window.gtag("event", event, {
    link_url: link,
    transport_type: "beacon",
  });

  // Google Ads conversion only fires when both the ID and the per-event
  // label are configured. We skip silently otherwise — partial setup is
  // fine, just means Ads attribution lags GA4 until the labels are added.
  const label = GADS_LABELS[event];
  if (GADS_CONVERSION_ID && label) {
    window.gtag("event", "conversion", {
      send_to: `${GADS_CONVERSION_ID}/${label}`,
      transport_type: "beacon",
    });
  }
}

/**
 * Resolve a clicked anchor's href scheme to one of our tracked
 * conversion events. Returns null for non-conversion links (internal
 * navigation, external sites, etc.) so the click handler can short-circuit.
 */
export function conversionEventForHref(
  href: string | null | undefined,
): ConversionEvent | null {
  if (!href) return null;
  if (href.startsWith("tel:")) return "phone_call";
  if (href.startsWith("sms:")) return "sms_message";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}
