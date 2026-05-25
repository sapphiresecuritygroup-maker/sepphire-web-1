import type { MetadataRoute } from "next";

/**
 * sitemap.xml — generated route (served at /sitemap.xml).
 *
 * Six public pages. The /gate route is intentionally excluded: it is the
 * temporary preview login and is removed at launch.
 */
const BASE_URL = "https://sapphire-security.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1.0 },
    { path: "/security", priority: 0.9 },
    { path: "/low-voltage", priority: 0.9 },
    { path: "/maintenance", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
