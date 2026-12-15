import { type ReactNode } from "react"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Section, type SectionSurface } from "@/components/ui/section"
import { buttonVariants } from "@/components/ui/button-variants"
import { brandRich } from "@/lib/rich-text"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface CtaProps {
  title?: ReactNode
  subtitle?: ReactNode
  buttonLabel?: string
  href?: string
  surface?: SectionSurface
}

export async function Cta({
  title,
  subtitle,
  buttonLabel,
  href = "/contact",
  surface = "subtle",
}: CtaProps) {
  const t = await getTranslations("Cta")

  const resolvedTitle = title ?? t.rich("title", brandRich)
  const resolvedSubtitle = subtitle ?? t("subtitle")
  const resolvedButton = buttonLabel ?? t("button")

  return (
    <Section surface={surface} bordered="top" className="py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-12">
        <div className="space-y-3 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-balance text-foreground">
            {resolvedTitle}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {resolvedSubtitle}
          </p>
        </div>

        <Link
          href={href}
          className={cn(
            buttonVariants({ variant: "brand", size: "lg" }),
            "px-7 font-semibold shrink-0 w-full md:w-auto"
          )}
        >
          <span>{resolvedButton}</span>
          <ArrowRight aria-hidden="true" className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    </Section>
  )
}
