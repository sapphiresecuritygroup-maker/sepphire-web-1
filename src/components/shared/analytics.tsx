"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  GA4_ID,
  GADS_CONVERSION_ID,
  analyticsEnabled,
  conversionEventForHref,
  trackConversion,
} from "@/lib/analytics";

/**
 * Mount once in src/app/layout.tsx. Does three things on the client:
 *
 *   1. Loads the gtag.js script + initializes GA4 and Google Ads (when
 *      the env vars are populated; otherwise renders nothing and skips
 *      every network request).
 *   2. Fires a page_view to GA4 on every Next.js route change, and a
 *      Google Ads "contact_page_view" conversion when the path is /contact.
 *      App Router doesn't auto-fire GA4 pageviews on client navigations,
 *      so we drive it from usePathname.
 *   3. Installs a single delegated click listener that catches every
 *      tel: / sms: / mailto: anchor click anywhere on the page and fires
 *      the matching conversion. This is one global listener instead of
 *      decorating every Call/Text/Email button — the existing button
 *      components stay unchanged.
 *
 * Delegation note: the listener uses capture-phase so it runs before any
 * React-attached onClick that might preventDefault, AND it walks up the
 * event composedPath() so it still catches clicks on the inner <span>
 * children inside the E3 button-in-button structure.
 */
export function Analytics() {
  const pathname = usePathname();

  // Pageview on every route change (and on initial mount).
  useEffect(() => {
    if (!analyticsEnabled() || typeof window === "undefined" || !window.gtag) {
      return;
    }
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });

    // /contact page view doubles as a "warmer signal" conversion for Ads.
    if (pathname === "/contact") {
      trackConversion("contact_page_view", pathname);
    }
  }, [pathname]);

  // Global click listener for tel:/sms:/mailto: anchors.
  useEffect(() => {
    if (!analyticsEnabled()) return;

    const onClick = (e: MouseEvent) => {
      // composedPath walks shadow-DOM-safely; for plain DOM it walks up
      // the parent chain. Find the first anchor in the path.
      const path = e.composedPath();
      let anchor: HTMLAnchorElement | null = null;
      for (const node of path) {
        if (
          node instanceof HTMLElement &&
          node.tagName === "A" &&
          (node as HTMLAnchorElement).href
        ) {
          anchor = node as HTMLAnchorElement;
          break;
        }
      }
      if (!anchor) return;

      // getAttribute("href") preserves the raw scheme (tel:, sms:, mailto:);
      // anchor.href resolves to absolute URL which would mask the scheme on
      // some browsers' mailto: handling. Use the raw attribute.
      const rawHref = anchor.getAttribute("href");
      const event = conversionEventForHref(rawHref);
      if (event) {
        trackConversion(event, rawHref ?? undefined);
      }
    };

    // Capture phase so we fire before any stopPropagation higher up.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // No env vars? Render nothing.
  if (!GA4_ID) return null;

  // gtag.js loader + initial config. Google Ads config is conditional —
  // only added when GADS_CONVERSION_ID is set so we don't initialize an
  // empty Ads property in dev.
  const gtagInit = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', '${GA4_ID}', { send_page_view: false });
    ${GADS_CONVERSION_ID ? `gtag('config', '${GADS_CONVERSION_ID}');` : ""}
  `;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {gtagInit}
      </Script>
    </>
  );
}
