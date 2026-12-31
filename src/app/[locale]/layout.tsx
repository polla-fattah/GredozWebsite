import type { Metadata } from "next"
import localFont from "next/font/local"
import "../globals.css"
import "lenis/dist/lenis.css"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import SmoothScroll from "@/components/SmoothScroll"
import {
  buildSiteGraphJsonLd,
  getOpenGraphLocales,
  serializeJsonLd,
} from "@/lib/seo"

const arkanGraphik = localFont({
  src: [
    {
      path: "../../fonts/Arkan_Graphik-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/Arkan_Graphik-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/Arkan_Graphik-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-arkan",
  display: "swap",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!routing.locales.includes(locale as "en" | "ar" | "ku")) {
    return {}
  }
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const { ogLocale, alternateOgLocales } = getOpenGraphLocales(locale)

  return {
    metadataBase: new URL("https://gredoz.krd"),
    title: {
      template: "%s",
      default: t("defaultTitle"),
    },
    description: t("defaultDescription"),
    keywords: [
      "Gredoz",
      "گرێدۆز",
      "software development",
      "hardware supply",
      "IT infrastructure",
      "data solutions",
      "data analytics",
      "enterprise networking",
      "cabling and servers",
      "Erbil IT company",
      "Kurdistan tech solutions",
      "Iraq IT services",
      "custom web apps",
      "mobile app development",
      "چارەسەری نەرمەکاڵا",
      "کۆمپانیای ئایتی لە هەولێر",
      "ڕەقەکاڵا و داتا کوردستان",
      "شركة برمجيات أربيل",
      "حلول البرمجيات والأجهزة والبيانات",
    ],
    authors: [{ name: "Gredoz" }],
    creator: "Gredoz",
    publisher: "Gredoz",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
        ku: "/ku",
        "x-default": "/ku",
      },
    },
    openGraph: {
      title: {
        template: "%s",
        default: t("defaultTitle"),
      },
      description: t("defaultDescription"),
      url: `https://gredoz.krd/${locale}`,
      siteName: t("defaultTitle"),
      locale: ogLocale,
      alternateLocale: alternateOgLocales,
      type: "website",
      images: [
        {
          url: "/images/isometric_financial_dashboard.jpg",
          width: 1200,
          height: 630,
          alt: t("defaultTitle"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: {
        template: "%s",
        default: t("defaultTitle"),
      },
      description: t("defaultDescription"),
      images: ["/images/isometric_financial_dashboard.jpg"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!routing.locales.includes(locale as "en" | "ar" | "ku")) {
    notFound()
  }
  setRequestLocale(locale)

  const [allMessages, tNav, tFooter, tMeta] = await Promise.all([
    getMessages() as Promise<Record<string, unknown>>,
    getTranslations({ locale, namespace: "Navbar" }),
    getTranslations({ locale, namespace: "Footer" }),
    getTranslations({ locale, namespace: "Metadata" }),
  ])
  const layoutMessages = { Navbar: allMessages.Navbar }
  const siteGraphJsonLd = buildSiteGraphJsonLd({
    locale,
    description: tMeta("defaultDescription"),
    sections: [
      {
        name: tNav("services"),
        description: tMeta("Services.description"),
        path: "/services",
      },
      {
        name: tNav("about"),
        description: tMeta("About.description"),
        path: "/about",
      },
      {
        name: tNav("team"),
        description: tMeta("Team.description"),
        path: "/team",
      },
      {
        name: tFooter("contact"),
        description: tMeta("Contact.description"),
        path: "/contact",
      },
    ],
  })
  const dir = locale === "ar" || locale === "ku" ? "rtl" : "ltr"
  const skipLabel =
    locale === "ku"
      ? "بڕۆ بۆ ناوەڕۆکی سەرەکی"
      : locale === "ar"
        ? "انتقل إلى المحتوى الرئيسي"
        : "Skip to main content"

  return (
    <html
      lang={locale}
      dir={dir}
      className={arkanGraphik.variable}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteGraphJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-foreground"
        >
          {skipLabel}
        </a>
        <NextIntlClientProvider locale={locale} messages={layoutMessages}>
          <SmoothScroll>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
              disableTransitionOnChange
            >
              <div className="min-h-screen flex flex-col overflow-x-clip">
                <Navbar />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
            </ThemeProvider>
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
