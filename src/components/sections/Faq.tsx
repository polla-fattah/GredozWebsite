"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { TechGrid, AmbientGlow } from "@/components/ui/background-patterns"
import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"
import { Plus, Minus } from "lucide-react"

export function Faq() {
  const t = useTranslations("Faq")
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const items = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
    { q: t("q6"), a: t("a6") },
  ]

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative py-14 md:py-20 bg-background text-foreground overflow-hidden border-t border-border/40">
      <TechGrid mask="faded" />
      <AmbientGlow position="split" className="opacity-55 md:opacity-50" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <Reveal className="flex flex-col gap-4 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight">
              {t.rich("title", {
                italic: (chunks) => <span className="text-foreground">{chunks}</span>
              })}
            </h2>
            <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
              {t("subtitle")}
            </p>
          </Reveal>

          <Reveal delay={75} className="flex flex-col gap-3.5 w-full">
            {items.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-border/60 bg-card overflow-hidden transition-colors shadow-sm hover:border-foreground/30"
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full p-6 sm:p-7 flex items-center justify-between gap-6 text-left rtl:text-right hover:bg-muted/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-medium text-foreground tracking-tight">
                      {item.q}
                    </span>
                    <div className="p-2 rounded-xl bg-muted border border-border/40 shrink-0 text-foreground">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 text-sm sm:text-base text-muted-foreground font-light leading-relaxed border-t border-border/40">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
