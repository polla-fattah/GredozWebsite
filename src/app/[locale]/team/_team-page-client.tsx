"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"
import { TechGrid, AmbientGlow } from "@/components/ui/background-patterns"
import { Team } from "@/components/sections/Team"

export function TeamPageClient() {
  const t = useTranslations("TeamPage")
  const tCommon = useTranslations("AboutPage.cta")

  return (
    <div className="relative bg-background min-h-screen pb-20">
      <div className="absolute inset-x-0 top-0 h-[100vh] overflow-hidden pointer-events-none select-none">
        <TechGrid mask="hero" />
        <AmbientGlow position="top-right" className="opacity-70 md:opacity-85" />
      </div>

      <section className="container max-w-7xl mx-auto px-4 pt-28 md:pt-36 relative z-10">
        <div className="flex flex-col gap-10 md:gap-14">
          <div className="max-w-5xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[76px] font-medium tracking-tight leading-[1.3] py-2">
              {t.rich("heroTitle", {
                italic: (chunks) => <span>{chunks}</span>
              })}
            </h1>
          </div>

          <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-end pt-2">
            <p className="md:col-span-8 text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              {t("heroSubtitle")}
            </p>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 justify-end">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full px-8 text-sm h-12 w-full sm:w-auto tracking-wider font-semibold bg-foreground text-background hover:bg-foreground/90 transition-colors shrink-0 justify-center"
                )}
              >
                {t("startProject")}
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "rounded-full px-8 text-sm h-12 w-full sm:w-auto tracking-wider font-semibold border-border/60 hover:bg-foreground hover:text-background transition-colors shrink-0 justify-center"
                )}
              >
                {t("exploreServices")}
              </Link>
            </div>
          </div>

          <div className="pt-2 md:pt-4">
            <Team showHeader={false} withGradient={false} immediateReveal />
          </div>
        </div>
      </section>

      <section className="container max-w-7xl mx-auto px-4 py-12 md:py-16 relative z-10">
        <Reveal className="rounded-3xl border border-border/60 bg-card p-8 sm:p-12 md:p-14 text-center flex flex-col items-center gap-6 md:gap-8 shadow-sm relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight">
              {tCommon("title")}
            </h2>

            <p className="text-muted-foreground text-base md:text-lg max-w-2xl font-light leading-relaxed">
              {tCommon("subtitle")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full px-10 text-sm h-13 tracking-wider font-semibold bg-foreground text-background hover:bg-foreground/90 transition-transform hover:scale-105 active:scale-95"
              )}
            >
              {tCommon("button")}
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full px-10 text-sm h-13 tracking-wider font-semibold border-border/60 hover:bg-muted dark:hover:bg-muted dark:hover:text-foreground"
              )}
            >
              {t("exploreServices")}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
