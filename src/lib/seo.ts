import type { Metadata } from "next"
import { getBrandLogo } from "@/lib/logo"

const SITE_URL = "https://gredoz.krd"
const DEFAULT_OG_IMAGE = "/images/isometric_financial_dashboard.jpg"
const OG_LOCALE_MAP: Record<string, string> = {
  ku: "ku_IQ",
  ar: "ar_IQ",
  en: "en_US",
}

/**
 * Resolves the primary OpenGraph locale tag and alternate OpenGraph locale tags for all three supported locales.
 */
export function getOpenGraphLocales(locale: string): {
  ogLocale: string
  alternateOgLocales: string[]
} {
  const ogLocale = OG_LOCALE_MAP[locale] ?? OG_LOCALE_MAP.ku
  const alternateOgLocales = Object.entries(OG_LOCALE_MAP)
    .filter(([code]) => code !== locale)
    .map(([, tag]) => tag)

  return { ogLocale, alternateOgLocales }
}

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
  const { ogLocale, alternateOgLocales } = getOpenGraphLocales(locale)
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
        "x-default": `/ku${normalizedPath}`,
      },
    },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: resolvedSiteName,
      locale: ogLocale,
      alternateLocale: alternateOgLocales,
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

export interface SiteNavigationSection {
  name: string
  description: string
  path: string
}

export interface BreadcrumbItem {
  name: string
  path: string
}

/**
 * Serializes a JSON-LD payload while escaping angle brackets against script injection.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

/**
 * Builds localized Organization, WebSite, and SiteNavigationElement JSON-LD to support Google site name and Sitelinks discovery.
 */
export function buildSiteGraphJsonLd({
  locale,
  description,
  sections,
}: {
  locale: string
  description: string
  sections: SiteNavigationSection[]
}): Record<string, unknown> {
  const brandName = locale === "en" ? "Gredoz" : "گرێدۆز"
  const logoSpec = getBrandLogo(locale, "light")

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: brandName,
        alternateName: ["Gredoz", "گرێدۆز"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${logoSpec.src}`,
          width: logoSpec.width,
          height: logoSpec.height,
        },
        description,
        email: "info@gredoz.krd",
        telephone: "+9647874401600",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Erbil",
          addressRegion: "Kurdistan Region",
          addressCountry: "IQ",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/${locale}#website`,
        url: `${SITE_URL}/${locale}`,
        name: brandName,
        alternateName: ["Gredoz", "گرێدۆز"],
        description,
        inLanguage: locale,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/${locale}#sitelinks`,
        itemListElement: sections.map((section, index) => {
          const normalizedPath = section.path.startsWith("/")
            ? section.path
            : `/${section.path}`
          return {
            "@type": "SiteNavigationElement",
            position: index + 1,
            name: section.name,
            description: section.description,
            url: `${SITE_URL}/${locale}${normalizedPath}`,
          }
        }),
      },
    ],
  }
}

/**
 * Builds localized BreadcrumbList JSON-LD establishing parent-child hierarchy for Google Sitelinks and search breadcrumbs.
 */
export function buildBreadcrumbJsonLd(
  locale: string,
  items: BreadcrumbItem[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalizedPath = item.path
        ? item.path.startsWith("/")
          ? item.path
          : `/${item.path}`
        : ""
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}/${locale}${normalizedPath}`,
      }
    }),
  }
}
