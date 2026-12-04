import type { Metadata } from "next";

export const SITE_URL = "https://internistamedellin.com";
export const SITE_NAME = "Dr. Willmer Obregón - Medicina Interna";
export const DEFAULT_OG_IMAGE = "/Dr.-Willmer-Obregon-consultorio.jpg";
export const DEFAULT_OG_ALT =
  "Dr. Willmer Obregón en su consultorio de medicina interna en Medellín";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

/** Builds unique SEO, OpenGraph, Twitter, and canonical metadata per route. */
export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_ALT,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(noIndex && {
      robots: {
        index: false,
        follow: true,
      },
    }),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "es_CO",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
