/*
 * Kept apart from font-extractor.ts, which imports pdf-lib: the editor needs this
 * helper on page load, and importing it from there pulled in all of pdf-lib.
 */

/** Strip PDF subset prefix like "AAAAAB+OpenSans-Regular" → "OpenSans-Regular" */
export function cleanFontName(baseFont: string): string {
  return baseFont
    .replace(/^\//, "")
    .replace(/^[A-Z]{6}\+/, "")
    .trim();
}
