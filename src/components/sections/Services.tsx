import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Section, SectionHeader } from "@/components/ui/section"
import { brandRich } from "@/lib/rich-text"
import { Code2, Cpu, Database, ArrowRight } from "lucide-react"

export async function Services() {
  const t = await getTranslations("Services")

  const pillars = [
    {
      id: "software",
      title: t("s1_title"),
      description: t("s1_desc"),
      icon: Code2,
    },
    {
      id: "hardware",
      title: t("s2_title"),
      description: t("s2_desc"),
      icon: Cpu,
    },
    {
      id: "data",
      title: t("s3_title"),
      description: t("s3_desc"),
      icon: Database,
    },
  ]

  return (
    <Section id="services" surface="default" className="scroll-mt-24">
      <div className="flex flex-col gap-14 md:gap-20">
        <SectionHeader
          title={t.rich("title", brandRich)}
          description={t("subtitle")}
          action={
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-foreground hover:text-brand transition-colors"
            >
              <span>{t("explore")}</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.id}
                className="border-t border-border pt-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3.5">
                  <Icon
                    aria-hidden="true"
                    className="w-5 h-5 text-brand stroke-[1.75]"
                  />
                  <h3 className="text-2xl font-medium tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <Link
                  href={`/services#${pillar.id}`}
                  className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-foreground hover:text-brand transition-colors w-fit"
                >
                  <span>{t("viewDetails")}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
