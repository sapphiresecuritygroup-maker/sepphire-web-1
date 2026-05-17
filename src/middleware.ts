import { NextRequest, NextResponse } from "next/server";

/**
 * Preview password gate.
 *
 * Keeps the in-progress site behind a password on the Vercel preview
 * deployment, on any Vercel plan (no Pro required). It is a TEMPORARY gate:
 * delete this file and src/app/gate/ in one commit when the site goes live.
 *
 * Implementation note: HTTP Basic Auth is NOT used because Vercel's edge
 * strips the `WWW-Authenticate` header from middleware responses, so a
 * browser would never show the native login prompt. Instead this checks a
 * cookie and rewrites unauthenticated requests to the /gate password page.
 *
 * The password defaults to the value below and can be overridden per
 * environment with the PREVIEW_PASSWORD env var in Vercel.
 */
const COOKIE = "sp_preview";
const PREVIEW_PASSWORD =
  process.env.PREVIEW_PASSWORD ?? "Sapphire-Preview-9fK2mQ";

export function middleware(req: NextRequest) {
  const authed = req.cookies.get(COOKIE)?.value === PREVIEW_PASSWORD;
  const { pathname } = req.nextUrl;

  // Already authenticated, or already on the gate page → let it through.
  if (authed || pathname === "/gate") {
    return NextResponse.next();
  }

  // Everything else → serve the gate page (URL is preserved via rewrite).
  const url = req.nextUrl.clone();
  url.pathname = "/gate";
  return NextResponse.rewrite(url);
}

/**
 * Gate every page request. Next internals and static assets are excluded so
 * the gate page's own CSS/JS load, and so the gate fires once per session.
 */
export const config = {
  matcher: ["/((?!_next/static|_next/image|icon.png|robots.txt|sitemap.xml).*)"],
};
