import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TWITTER, SITE_URL } from "./constants";
import type { ToolSlug } from "./constants";
import { getToolSeo } from "./seo-content";

const DEFAULT_KEYWORDS = [
  "pdf editor",
  "edit pdf online",
  "free pdf editor",
  "merge pdf",
  "split pdf",
  "compress pdf",
  "sign pdf",
  "pdf watermark",
  "online pdf tools",
  "pdf converter",
  "free pdf tools",
];

export function createMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  keywords = [],
  ogImage = "/og-image.png",
  ogImageAlt = `${SITE_NAME} - Free Online PDF Editor`,
  noIndex = false,
}: {
  title?: string;
  /** The whole title, for pages where " | PdfEdit+" should not be added. */
  absoluteTitle?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
}): Metadata {
  const defaultTitle = `${SITE_NAME} - Free Online PDF Editor | Edit, Merge, Split, Convert PDFs`;
  // Layout applies `title.template` (`%s | SITE_NAME`); keep page titles short.
  const fullTitle = absoluteTitle ?? (title ? undefined : defaultTitle);
  const brandedTitle = fullTitle ?? `${title} | ${SITE_NAME}`;
  const desc = description || SITE_DESCRIPTION;
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: fullTitle ? { absolute: fullTitle } : title,
    description: desc,
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    applicationName: SITE_NAME,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    category: "productivity",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: brandedTitle,
      description: desc,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description: desc,
      images: [ogImage === "/og-image.png" ? "/twitter-card.png" : ogImage],
      creator: SITE_TWITTER,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          nocache: false,
          googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function createToolMetadata(slug: ToolSlug): Metadata {
  const seo = getToolSeo(slug);
  return createMetadata({
    title: seo.title,
    description: seo.description,
    path: `/${slug}`,
    keywords: seo.keywords,
    // Made by scripts/og-images.mjs; run it when adding a tool or changing an H1.
    ogImage: `/og/${slug}.png`,
    ogImageAlt: `${seo.h1} | ${SITE_NAME}`,
  });
}
