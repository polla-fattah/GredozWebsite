import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { PageHero } from "@/components/ui/page-hero"
import { Section, SectionHeader } from "@/components/ui/section"
import { Reveal } from "@/components/ui/reveal"
import { Process } from "@/components/sections/Process"
import { Cta } from "@/components/sections/Cta"
import { ServicePillar, type ServicePillarItem } from "@/components/sections/ServicePillar"
import { brandRich } from "@/lib/rich-text"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"
import { Code2, Cpu, Database } from "lucide-react"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata.Services" })

  return buildPageMetadata({
    locale,
    path: "/services",
    title: t("title"),
    description: t("description"),
  })
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, tNav] = await Promise.all([
    getTranslations("ServicesPage"),
    getTranslations("Navbar"),
  ])
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav("home"), path: "" },
    { name: tNav("services"), path: "/services" },
  ])

  const metrics = [
    { val: t("metrics.m1_val"), label: t("metrics.m1_label") },
    { val: t("metrics.m2_val"), label: t("metrics.m2_label") },
    { val: t("metrics.m3_val"), label: t("metrics.m3_label") },
    { val: t("metrics.m4_val"), label: t("metrics.m4_label") },
  ]

  const pillars = [
    {
      id: "software",
      title: t("software.title"),
      description: t("software.desc"),
      items: t.raw("software.items") as ServicePillarItem[],
      icon: Code2,
    },
    {
      id: "hardware",
      title: t("hardware.title"),
      description: t("hardware.desc"),
      items: t.raw("hardware.items") as ServicePillarItem[],
      icon: Cpu,
    },
    {
      id: "data",
      title: t("data.title"),
      description: t("data.desc"),
      items: t.raw("data.items") as ServicePillarItem[],
      icon: Database,
    },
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
        title={t.rich("title", brandRich)}
        subtitle={t("subtitle")}
        links={
          <>
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <Link
                  key={p.id}
                  href={`/services#${p.id}`}
                  className="min-h-10 inline-flex items-center gap-2 px-3.5 rounded-lg border border-border bg-surface/60 text-sm font-medium text-foreground hover:border-brand/50 hover:text-brand transition-colors"
                >
                  <Icon aria-hidden="true" className="w-3.5 h-3.5 text-brand stroke-[1.75]" />
                  <span>{p.title}</span>
                </Link>
              )
            })}
          </>
        }
      />

      <Section surface="subtle" padding="compact" bordered="bottom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {metrics.map((m) => (
            <div key={m.label} className="space-y-1.5">
              <div className="text-xl sm:text-2xl font-medium text-brand">
                {m.val}
              </div>
              <div className="text-sm text-muted-foreground">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="offerings" surface="default" animate={false} className="scroll-mt-24">
        <div className="flex flex-col gap-14 md:gap-20">
          <Reveal>
            <SectionHeader
              align="start"
              title={t.rich("offeringsTitle", brandRich)}
              description={t("offeringsSubtitle")}
            />
          </Reveal>

          <div className="flex flex-col">
            {pillars.map((pillar) => (
              <ServicePillar
                key={pillar.id}
                id={pillar.id}
                title={pillar.title}
                description={pillar.description}
                ctaLabel={t("discussSolution")}
                items={pillar.items}
                icon={pillar.icon}
              />
            ))}
          </div>
        </div>
      </Section>

      <Process id="how-we-work" surface="subtle" bordered="top" />

      <Cta
        surface="default"
        title={t("cta.title")}
        subtitle={t("cta.subtitle")}
        buttonLabel={t("cta.button")}
      />
    </div>
  )
}
