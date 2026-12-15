import { getTranslations } from "next-intl/server"
import { Section, SectionHeader } from "@/components/ui/section"
import { brandRich } from "@/lib/rich-text"

export async function Features() {
  const t = await getTranslations("Features")

  const principles = [
    { title: t("f1_title"), desc: t("f1_desc") },
    { title: t("f2_title"), desc: t("f2_desc") },
    { title: t("f3_title"), desc: t("f3_desc") },
  ]

  return (
    <Section id="why-gredoz" surface="default" className="scroll-mt-24">
      <div className="flex flex-col gap-14 md:gap-20">
        <SectionHeader
          align="start"
          title={t.rich("title", brandRich)}
          description={t("subtitle")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {principles.map((item) => (
            <div key={item.title} className="border-t border-border pt-8 space-y-3">
              <h3 className="text-xl font-medium tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
