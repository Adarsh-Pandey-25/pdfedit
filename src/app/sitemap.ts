import type { MetadataRoute } from "next";
import { SITE_URL, TOOLS } from "@/lib/constants";
import { GUIDES } from "@/lib/guides";
import { PAGE_UPDATED, TOOL_UPDATED } from "@/lib/page-dates";

/**
 * Generated from the same sources as canonicals and robots.txt (`SITE_URL`,
 * `TOOLS`, `GUIDES`), so new pages appear automatically. `lastModified` is
 * always a recorded content date, never the build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: keyof typeof PAGE_UPDATED) => ({
    url: `${SITE_URL}${path}`,
    lastModified: PAGE_UPDATED[path],
  });
  // The guides index lists every guide with its date, so it changes with the newest one.
  const newestGuide = GUIDES.map((guide) => guide.updated).sort().at(-1);

  return [
    page("/"),
    ...TOOLS.map((tool) => ({
      url: `${SITE_URL}${tool.href}`,
      lastModified: TOOL_UPDATED[tool.slug],
    })),
    page("/about"),
    page("/privacy"),
    page("/terms"),
    { url: `${SITE_URL}/guides`, lastModified: newestGuide },
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: guide.updated,
    })),
  ];
}
