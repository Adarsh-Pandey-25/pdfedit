import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, TOOLS } from "@/lib/constants";
import { GUIDES } from "@/lib/guides";
import { MAX_FILE_LABEL } from "@/lib/limits";
import { getToolSeo } from "@/lib/seo-content";

/** /llms.txt (https://llmstxt.org), built from TOOLS and GUIDES so it can't go stale. */
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Files are processed in the visitor's browser and are not uploaded to a server. The limit is ${MAX_FILE_LABEL} per file.`,
    "",
    "## Tools",
    "",
    ...TOOLS.map((tool) => `- [${tool.title}](${SITE_URL}${tool.href}): ${getToolSeo(tool.slug).description}`),
    "",
    "## Guides",
    "",
    ...GUIDES.map((guide) => `- [${guide.title}](${SITE_URL}/guides/${guide.slug}): ${guide.description}`),
    "",
    "## About",
    "",
    `- [About ${SITE_NAME}](${SITE_URL}/about)`,
    `- [Privacy Policy](${SITE_URL}/privacy)`,
    `- [Terms](${SITE_URL}/terms)`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
