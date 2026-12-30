import type { ToolSlug } from "@/lib/constants";

/**
 * The day each page's visible content last changed (YYYY-MM-DD), used for
 * `lastmod` in the sitemap. Update a date when you change what visitors read;
 * leave it alone for refactors, styling and site-wide changes such as the
 * footer. Google ignores lastmod on sites where it is not accurate.
 *
 * Every tool needs an entry (TypeScript fails the build if one is missing).
 * Guides keep their dates in `src/lib/guides.ts`.
 */
export const TOOL_UPDATED: Record<ToolSlug, string> = {
  merge: "2026-11-04",
  split: "2026-11-13",
  compress: "2026-11-16",
  "pdf-to-image": "2026-10-15",
  "image-to-pdf": "2026-10-29",
  "word-to-pdf": "2026-11-02",
  "text-to-pdf": "2026-10-18",
  rotate: "2026-10-15",
  watermark: "2026-10-15",
  "page-numbers": "2026-10-15",
  viewer: "2026-11-07",
  edit: "2026-11-02",
  protect: "2026-10-16",
  unlock: "2026-10-15",
  sign: "2026-10-15",
  "extract-text": "2026-11-02",
};

/** Add a line here when you add a page that is not a tool or a guide. */
export const PAGE_UPDATED = {
  "/": "2026-12-28",
  "/about": "2026-12-30",
  "/privacy": "2026-10-01",
  "/terms": "2026-10-01",
} as const;
