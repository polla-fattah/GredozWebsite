import { getTranslations } from "next-intl/server"
import { Section, SectionHeader } from "@/components/ui/section"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { brandRich } from "@/lib/rich-text"
import { FaqAccordion, type FaqItem } from "./FaqAccordion"

export async function Faq() {
  const t = await getTranslations("Faq")

  const items: FaqItem[] = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
    { q: t("q6"), a: t("a6") },
  ]

  return (
    <Section id="faq" surface="default" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-10">
          <SectionHeader
            align="start"
            title={t.rich("title", brandRich)}
            description={t("subtitle")}
          />
          <EditorialSketch
            lightSrc="/images/sketches/systems-light.png"
            darkSrc="/images/sketches/systems-dark.png"
            width={673}
            height={462}
            sizes="(max-width: 640px) 176px, 240px"
            className="w-44 sm:w-52 lg:w-full lg:max-w-[240px] mx-auto lg:mx-0 pt-2 lg:pt-0"
          />
        </div>

        <div className="lg:col-span-7">
          <FaqAccordion items={items} />
        </div>
      </div>
    </Section>
  )
}
