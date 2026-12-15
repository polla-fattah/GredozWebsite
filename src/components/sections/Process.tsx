import { getTranslations } from "next-intl/server"
import {
  Section,
  SectionHeader,
  type SectionBorder,
  type SectionSurface,
} from "@/components/ui/section"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { brandRich } from "@/lib/rich-text"

interface ProcessProps {
  id?: string
  surface?: SectionSurface
  bordered?: SectionBorder
}

export async function Process({
  id = "process",
  surface = "subtle",
  bordered = true,
}: ProcessProps) {
  const t = await getTranslations("Process")

  const steps = [
    { title: t("step1_title"), desc: t("step1_desc") },
    { title: t("step2_title"), desc: t("step2_desc") },
    { title: t("step3_title"), desc: t("step3_desc") },
    { title: t("step4_title"), desc: t("step4_desc") },
  ]

  return (
    <Section id={id} surface={surface} bordered={bordered} className="scroll-mt-24">
      <div className="flex flex-col gap-14 md:gap-16">
        <SectionHeader
          align="split"
          title={t.rich("title", brandRich)}
          description={t("subtitle")}
          action={
            <EditorialSketch
              lightSrc="/images/sketches/process-light.png"
              darkSrc="/images/sketches/process-dark.png"
              width={1012}
              height={87}
              sizes="(max-width: 640px) 260px, 300px"
              flipRtl
              className="w-full max-w-[260px] sm:max-w-[300px] mx-auto lg:mx-0 pt-2 lg:pt-0"
            />
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {steps.map((step) => (
            <div key={step.title} className="border-t border-border pt-7 space-y-2.5">
              <h3 className="text-xl font-medium tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
