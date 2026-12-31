import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { PageHero } from "@/components/ui/page-hero"
import { Section, SectionHeader } from "@/components/ui/section"
import { Team } from "@/components/sections/Team"
import { brandRich } from "@/lib/rich-text"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"
import { Code2, Cpu, Database, Layers, MapPin, ShieldCheck } from "lucide-react"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata.About" })

  return buildPageMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("description"),
  })
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, tNav] = await Promise.all([
    getTranslations("AboutPage"),
    getTranslations("Navbar"),
  ])
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav("home"), path: "" },
    { name: tNav("about"), path: "/about" },
  ])

  const hubPillars = [
    {
      title: t("hub.h1_title"),
      desc: t("hub.h1_desc"),
      icon: Code2,
    },
    {
      title: t("hub.h2_title"),
      desc: t("hub.h2_desc"),
      icon: Cpu,
    },
    {
      title: t("hub.h3_title"),
      desc: t("hub.h3_desc"),
      icon: Database,
    },
  ]

  const values = [
    { title: t("values.v1_title"), desc: t("values.v1_desc") },
    { title: t("values.v2_title"), desc: t("values.v2_desc") },
    { title: t("values.v3_title"), desc: t("values.v3_desc") },
    { title: t("values.v4_title"), desc: t("values.v4_desc") },
  ]

  const locationSpecs = [
    { label: t("location.locationLabel"), value: t("location.city"), icon: MapPin },
    { label: t("location.communicationLabel"), value: t("location.languages"), icon: Layers },
    { label: t("location.deliveryLabel"), value: t("location.delivery"), icon: ShieldCheck },
  ]

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <PageHero
        title={t.rich("heroTitle", brandRich)}
        subtitle={t("heroSubtitle")}
      />

      <Section surface="subtle" bordered="bottom">
        <div className="flex flex-col gap-16 md:gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                align="start"
                title={t.rich("story.title", brandRich)}
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>{t("story.p1")}</p>
              <p className="text-foreground font-medium">{t("story.p2")}</p>
            </div>
          </div>

          <div className="border-t border-border pt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {hubPillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="space-y-2.5">
                  <Icon aria-hidden="true" className="w-4 h-4 text-brand stroke-[1.75]" />
                  <h3 className="text-base font-medium text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      <Section surface="default">
        <div className="flex flex-col gap-14 md:gap-16">
          <SectionHeader
            align="start"
            title={t.rich("values.title", brandRich)}
            description={t("values.subtitle")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {values.map((val) => (
              <div key={val.title} className="border-t border-border pt-7 space-y-2.5">
                <h3 className="text-lg font-medium text-foreground tracking-tight">
                  {val.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section surface="subtle" bordered>
        <div className="flex flex-col gap-14 md:gap-16">
          <SectionHeader
            align="start"
            title={t.rich("location.title", brandRich)}
            description={t("location.desc")}
          />

          <div className="border-t border-border pt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
            {locationSpecs.map((spec) => {
              const Icon = spec.icon
              return (
                <div key={spec.label} className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Icon aria-hidden="true" className="w-4 h-4 text-brand stroke-[1.75]" />
                    <span>{spec.label}</span>
                  </div>
                  <div className="text-sm font-medium text-foreground leading-snug">
                    {spec.value}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      <Team />
    </div>
  )
}
