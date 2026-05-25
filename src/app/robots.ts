import type { MetadataRoute } from "next";

/**
 * robots.txt — generated route (served at /robots.txt).
 *
 * Welcomes all crawlers, including AI answer-engine crawlers (GPTBot,
 * ClaudeBot, PerplexityBot, Google-Extended, etc.), which are covered by the
 * `*` rule. The explicit AI-bot entries below are documentation of intent:
 * Sapphire wants to be discoverable and citable in AI search.
 *
 * NOTE: the temporary preview password gate (src/middleware.ts) does not
 * affect this file. The middleware matcher excludes `.txt`/`.xml` paths, and
 * the gate is removed entirely at launch.
 */
const BASE_URL = "https://sapphire-security.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Claude-Web", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
