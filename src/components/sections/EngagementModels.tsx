import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Section, SectionHeader } from "@/components/ui/section"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { buttonVariants } from "@/components/ui/button-variants"
import { brandRich } from "@/lib/rich-text"
import { cn } from "@/lib/utils"
import { Check, ArrowRight, FileCheck, Lock, Server, Shield } from "lucide-react"

export async function EngagementModels() {
  const t = await getTranslations("Engagement")

  const models = [
    {
      title: t("m1_title"),
      desc: t("m1_desc"),
      cta: t("m1_cta"),
      href: "/contact?service=software",
      features: [t("m1_f1"), t("m1_f2")],
      highlight: false,
    },
    {
      title: t("m2_title"),
      desc: t("m2_desc"),
      cta: t("m2_cta"),
      href: "/contact",
      features: [t("m2_f1"), t("m2_f2")],
      highlight: true,
    },
    {
      title: t("m3_title"),
      desc: t("m3_desc"),
      cta: t("m3_cta"),
      href: "/contact?service=hardware",
      features: [t("m3_f1"), t("m3_f2")],
      highlight: false,
    },
  ]

  const guarantees = [
    { icon: FileCheck, title: t("guarantees.g1_title") },
    { icon: Lock, title: t("guarantees.g2_title") },
    { icon: Server, title: t("guarantees.g3_title") },
    { icon: Shield, title: t("guarantees.g4_title") },
  ]

  return (
    <Section id="engagement" surface="subtle" bordered className="scroll-mt-24">
      <div className="flex flex-col gap-14 md:gap-20">
        <SectionHeader
          align="split"
          title={t.rich("title", brandRich)}
          description={t("subtitle")}
          action={
            <EditorialSketch
              lightSrc="/images/sketches/collab-light.png"
              darkSrc="/images/sketches/collab-dark.png"
              width={615}
              height={478}
              sizes="(max-width: 640px) 144px, 192px"
              className="w-36 sm:w-44 lg:w-48 mx-auto lg:mx-0 pt-2 lg:pt-0"
            />
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {models.map((model) => (
            <div
              key={model.title}
              className={cn(
                "rounded-xl border border-border bg-card p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors",
                model.highlight && "border-t-2 border-t-brand"
              )}
            >
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <h3 className="text-2xl font-medium tracking-tight text-foreground">
                    {model.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {model.desc}
                  </p>
                </div>

                <ul className="border-t border-border pt-5 space-y-3">
                  {model.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-brand shrink-0 mt-0.5 stroke-[2.25]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={model.href}
                className={cn(
                  buttonVariants({
                    variant: model.highlight ? "brand" : "outline",
                    size: "default",
                  }),
                  "w-full h-11 md:h-10 text-xs font-semibold"
                )}
              >
                <span>{model.cta}</span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {guarantees.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex items-center gap-2.5">
                <Icon
                  aria-hidden="true"
                  className="w-4 h-4 text-brand shrink-0 stroke-[1.75]"
                />
                <span className="text-sm font-medium text-foreground">
                  {item.title}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
