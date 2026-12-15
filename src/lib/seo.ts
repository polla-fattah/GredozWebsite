import type { Metadata } from "next"

const SITE_URL = "https://gredoz.com"
const DEFAULT_OG_IMAGE = "/images/isometric_financial_dashboard.jpg"

interface PageMetadataOptions {
  locale: string
  path?: string
  title: string
  description: string
  siteName?: string
  ogTitle?: string
  image?: {
    url: string
    width?: number
    height?: number
    alt?: string
  }
}

/**
 * Builds complete page metadata preserving OpenGraph, Twitter Card, canonical, and hreflang alternates.
 */
export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  siteName,
  ogTitle,
  image,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : ""
  const canonicalPath = `/${locale}${normalizedPath}`
  const resolvedSiteName = siteName ?? (locale === "en" ? "Gredoz" : "گرێدۆز")
  const resolvedImage = image ?? {
    url: DEFAULT_OG_IMAGE,
    width: 1200,
    height: 630,
    alt: ogTitle ?? title,
  }

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${normalizedPath}`,
        ar: `/ar${normalizedPath}`,
        ku: `/ku${normalizedPath}`,
        "x-default": `/en${normalizedPath}`,
      },
    },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: resolvedSiteName,
      locale,
      type: "website",
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [resolvedImage.url],
    },
  }
}
