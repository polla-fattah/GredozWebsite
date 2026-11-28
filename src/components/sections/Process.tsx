"use client"

import { useTranslations } from "next-intl"
import { TechGrid, AmbientGlow } from "@/components/ui/background-patterns"
import { Reveal } from "@/components/ui/reveal"
import {
  Headphones,
  Calendar,
  Cpu,
  ShieldCheck
} from "lucide-react"

export function Process() {
  const t = useTranslations("Process")

  const steps = [
    {
      num: t("step1_num"),
      title: t("step1_title"),
      desc: t("step1_desc"),
      icon: <Headphones className="w-5 h-5 text-background stroke-[1.5]" />
    },
    {
      num: t("step2_num"),
      title: t("step2_title"),
      desc: t("step2_desc"),
      icon: <Calendar className="w-5 h-5 text-background stroke-[1.5]" />
    },
    {
      num: t("step3_num"),
      title: t("step3_title"),
      desc: t("step3_desc"),
      icon: <Cpu className="w-5 h-5 text-background stroke-[1.5]" />
    },
    {
      num: t("step4_num"),
      title: t("step4_title"),
      desc: t("step4_desc"),
      icon: <ShieldCheck className="w-5 h-5 text-background stroke-[1.5]" />
    },
  ]

  return (
    <section id="process" className="relative py-14 md:py-20 bg-foreground text-background overflow-hidden">
      <TechGrid variant="dark" mask="faded" />
      <AmbientGlow position="split" className="opacity-50 md:opacity-45" />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <Reveal className="flex flex-col gap-4 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight">
              {t.rich("title", {
                italic: (chunks) => <span>{chunks}</span>
              })}
            </h2>
            <p className="text-background/80 text-base md:text-lg font-light leading-relaxed">
              {t("subtitle")}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => (
              <Reveal
                key={index}
                delay={index * 65}
                className="group relative flex flex-col justify-between p-7 rounded-3xl border border-background/15 bg-background/[0.06] hover:border-background/30 hover:bg-background/10 transition-colors shadow-none"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-background/10 border border-background/10">
                      {step.icon}
                    </div>
                    <span className="font-mono text-xs font-semibold text-background/60 tracking-wider">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium tracking-tight text-background leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-sm text-background/70 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
