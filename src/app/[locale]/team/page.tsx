import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { Team } from "@/components/sections/Team"
import { brandRich } from "@/lib/rich-text"
import { buildPageMetadata } from "@/lib/seo"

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
  const tPage = await getTranslations("TeamPage")

  return (
    <div className="flex flex-col">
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
