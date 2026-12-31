import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { Team } from "@/components/sections/Team"
import { brandRich } from "@/lib/rich-text"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata.Team" })

  return buildPageMetadata({
    locale,
    path: "/team",
    title: t("title"),
    description: t("description"),
  })
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const [tPage, tNav] = await Promise.all([
    getTranslations("TeamPage"),
    getTranslations("Navbar"),
  ])
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav("home"), path: "" },
    { name: tNav("team"), path: "/team" },
  ])

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <PageHero
        title={tPage.rich("heroTitle", brandRich)}
        subtitle={tPage("heroSubtitle")}
      />

      <Section surface="default">
        <Team showHeader={false} />
      </Section>
    </div>
  )
}
