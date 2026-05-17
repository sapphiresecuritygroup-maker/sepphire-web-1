import { NextRequest, NextResponse } from "next/server";

/**
 * Preview password gate (HTTP Basic Auth).
 *
 * This keeps the in-progress site behind a password on the Vercel preview
 * deployment, on any Vercel plan (no Pro required). It is a TEMPORARY gate:
 * delete this file in one commit when the site goes live.
 *
 * Credentials default to the values below and can be overridden per
 * environment with the PREVIEW_USER / PREVIEW_PASSWORD env vars in Vercel.
 */
const PREVIEW_USER = process.env.PREVIEW_USER ?? "sapphire";
const PREVIEW_PASSWORD =
  process.env.PREVIEW_PASSWORD ?? "Sapphire-Preview-9fK2mQ";

export function middleware(req: NextRequest) {
  const auth = req.headers.get("authorization");

  if (auth) {
    const [scheme, encoded] = auth.split(" ");
    if (scheme === "Basic" && encoded) {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(":");
      const user = decoded.slice(0, sep);
      const pass = decoded.slice(sep + 1);
      if (user === PREVIEW_USER && pass === PREVIEW_PASSWORD) {
        return NextResponse.next();
      }
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Sapphire Security — preview"',
    },
  });
}

/**
 * Gate every page request. Next internals and static assets are excluded so
 * the 401 prompt fires once on the page request, then the browser replays
 * the credentials on every following asset request.
 */
export const config = {
  matcher: ["/((?!_next/static|_next/image|icon.png|robots.txt|sitemap.xml).*)"],
};
