import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Hero } from "@/components/sections/Hero"
import { AboutStats } from "@/components/sections/AboutStats"
import { Services } from "@/components/sections/Services"
import { Process } from "@/components/sections/Process"
import { Features } from "@/components/sections/Features"
import { EngagementModels } from "@/components/sections/EngagementModels"
import { Faq } from "@/components/sections/Faq"
import { Cta } from "@/components/sections/Cta"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata.Home" })

  return buildPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
  })
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="flex flex-col">
      <Hero />
      <AboutStats />
      <Services />
      <Process />
      <Features />
      <EngagementModels />
      <Faq />
      <Cta />
    </div>
  )
}
