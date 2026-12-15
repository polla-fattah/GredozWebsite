import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { buttonVariants } from "@/components/ui/button-variants"
import { AmbientGlow, TechGrid } from "@/components/ui/background-patterns"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { cn } from "@/lib/utils"
import { ArrowRight, Code2, Cpu, Database } from "lucide-react"

export async function Hero() {
  const [tHero, tServices] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("Services"),
  ])

  const disciplines = [
    {
      title: tServices("s1_title"),
      href: "/services#software",
      icon: Code2,
    },
    {
      title: tServices("s2_title"),
      href: "/services#hardware",
      icon: Cpu,
    },
    {
      title: tServices("s3_title"),
      href: "/services#data",
      icon: Database,
    },
  ]

  return (
    <section className="relative overflow-hidden bg-background text-foreground min-h-[100svh] md:min-h-[100dvh] flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 md:pt-36 md:pb-14">
      <TechGrid mask="hero" className="opacity-45" />
      <AmbientGlow className="opacity-45" />

      <div className="container max-w-7xl mx-auto px-5 sm:px-6 relative z-10 flex-1 flex flex-col justify-between gap-8 md:gap-12">
        <div className="flex-1 flex items-center py-6 md:py-8">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-first lg:order-last flex justify-center lg:justify-end">
              <div
                className="w-52 sm:w-60 lg:w-full lg:max-w-[340px] p-4 animate-hero-float"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at center, rgba(225, 88, 19, 0.10), transparent 68%)",
                }}
              >
                <EditorialSketch
                  lightSrc="/images/sketches/hero-light.png"
                  darkSrc="/images/sketches/hero-dark.png"
                  width={856}
                  height={596}
                  sizes="(max-width: 640px) 208px, (max-width: 1024px) 240px, 340px"
                  eager
                  className="w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-start flex flex-col items-center lg:items-start">
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight leading-[1.12] md:leading-[1.08] max-w-3xl text-balance">
                {tHero("headline")}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                {tHero("subheadline")}
              </p>

              <div className="pt-2 w-full sm:w-auto">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "brand", size: "lg" }),
                    "h-12 px-8 font-semibold w-full sm:w-auto"
                  )}
                >
                  <span>{tHero("talkToUs")}</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-brand/70 via-border to-border rtl:bg-gradient-to-l"
          />

          <div className="flex flex-wrap items-center justify-center sm:grid sm:grid-cols-3 gap-x-6 gap-y-2 sm:gap-8 pt-5 md:pt-7">
            {disciplines.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex sm:flex items-center justify-between gap-3 min-h-11 sm:min-h-0 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon
                      aria-hidden="true"
                      className="w-4 h-4 text-brand shrink-0 stroke-[1.75]"
                    />
                    <span className="text-sm sm:text-base font-medium text-foreground group-hover:text-brand transition-colors">
                      {item.title}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden sm:block w-4 h-4 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-brand group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all shrink-0"
                  />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
