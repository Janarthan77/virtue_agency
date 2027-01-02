import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://virtueinagency.in";

export const SITE_NAME = "Virtue IN Agency";
export const DEFAULT_OG_IMAGE = "/icon-512.png";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  canonicalPath?: string;
}

/**
 * Build consistent, unique per-page Metadata (canonical, Open Graph, Twitter, robots).
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  canonicalPath,
}: PageMetadataOptions): Metadata {
  const canonical = canonicalPath ?? path;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}${canonical}`,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 512,
          height: 512,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
