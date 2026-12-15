import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Section } from "@/components/ui/section"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { brandRich } from "@/lib/rich-text"
import { ArrowRight } from "lucide-react"

export async function AboutStats() {
  const [t, tAboutPage] = await Promise.all([
    getTranslations("About"),
    getTranslations("AboutPage"),
  ])

  return (
    <Section surface="subtle" bordered>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.14] text-balance text-foreground">
            {t.rich("title", brandRich)}
          </h2>
          <EditorialSketch
            lightSrc="/images/sketches/knot-light.png"
            darkSrc="/images/sketches/knot-dark.png"
            width={942}
            height={222}
            sizes="(max-width: 640px) 260px, 300px"
            flipRtl
            className="w-full max-w-[260px] sm:max-w-[300px] pt-2"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t("description")}
          </p>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-foreground hover:text-brand transition-colors w-fit"
          >
            <span>{tAboutPage("learnMore")}</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </Section>
  )
}
