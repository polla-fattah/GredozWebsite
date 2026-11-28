"use client"

import { useTranslations, useMessages } from "next-intl"
import { Link } from "@/i18n/routing"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { notFound, useParams } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight
} from "lucide-react"
import { TechGrid, AmbientGlow } from "@/components/ui/background-patterns"
import { findTeamMember, TEAM_MEMBERS_DATA } from "@/lib/team-data"

interface TeamMemberMessages {
  specialties?: string[]
  technologies?: string[]
  quote?: string
  overviewP3?: string
}

interface TeamDetailsMessages {
  TeamDetails?: Record<string, TeamMemberMessages>
}

export default function TeamMemberDetailsPage() {
  const t = useTranslations("TeamDetails")
  const tTeam = useTranslations("Team")
  const messages = useMessages() as TeamDetailsMessages
  const params = useParams()
  const slug = params.slug as string

  const member = findTeamMember(slug)
  if (!member) {
    notFound()
  }

  const memberMessages = messages?.TeamDetails?.[member.slug] || {}
  const specialties: string[] = Array.isArray(memberMessages.specialties)
    ? memberMessages.specialties
    : member.specialties

  const technologies: string[] = Array.isArray(memberMessages.technologies)
    ? memberMessages.technologies
    : member.technologies

  const quote: string = memberMessages.quote || ""
  const otherMembers = TEAM_MEMBERS_DATA.filter((m) => m.slug !== member.slug)

  return (
    <div className="relative bg-background min-h-screen pb-20 md:pb-28">
      <div className="absolute inset-x-0 top-0 h-[85vh] max-h-[760px] overflow-hidden pointer-events-none select-none">
        <TechGrid mask="hero" />
        <AmbientGlow position="top-right" className="opacity-65 md:opacity-80" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-background/60 to-background" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 pt-24 md:pt-28 relative z-10">
        <div className="flex flex-col gap-10 md:gap-12">
          <div className="flex items-center justify-between">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border/60 text-xs font-mono font-medium hover:bg-muted hover:border-foreground/30 transition-colors uppercase tracking-wider text-muted-foreground hover:text-foreground w-fit shadow-xs group"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5 transition-transform" />
              <span>{t("labels.back")}</span>
            </Link>
          </div>

          <div className="rounded-3xl border border-border/60 bg-card p-6 sm:p-10 md:p-12 shadow-xs">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-10 text-center md:text-start">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-muted/40 border border-border/60 flex items-center justify-center p-4 sm:p-5 shrink-0 shadow-xs">
                <Image
                  src={member.image}
                  alt={t(`${member.slug}.title`)}
                  width={110}
                  height={110}
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-contain max-h-full max-w-full"
                  fetchPriority="high"
                />
              </div>

              <div className="flex flex-col gap-4 flex-1">
                <div className="space-y-1.5">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground">
                    {t(`${member.slug}.title`)}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-light">
                    {t(`${member.slug}.role`)} · <span className="text-foreground/80 font-normal">{t(`${member.slug}.department`)}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-xs font-mono text-muted-foreground pt-1">
                  <span>{t(`${member.slug}.experience`)}</span>
                  <span>•</span>
                  <span>{t("labels.locationVal")}</span>
                  {member.github && (
                    <>
                      <span>•</span>
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground hover:underline inline-flex items-center gap-1 font-medium"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                      </a>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                  <Link
                    href={`/contact?team=${member.slug}`}
                    className={cn(
                      buttonVariants({ size: "default" }),
                      "rounded-full px-6 h-11 text-xs tracking-wider uppercase font-semibold bg-foreground text-background hover:bg-foreground/90 transition-colors gap-2"
                    )}
                  >
                    <span>{t("labels.discussProject")}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </Link>

                  <Link
                    href="/services"
                    className={cn(
                      buttonVariants({ size: "default", variant: "outline" }),
                      "rounded-full px-6 h-11 text-xs tracking-wider uppercase font-semibold border-border/80 hover:bg-muted transition-colors"
                    )}
                  >
                    <span>{t("labels.services")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {quote && (
            <div className="rounded-3xl border border-border/60 bg-card p-6 sm:p-10 text-start shadow-xs">
              <blockquote className="text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed text-foreground/90">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-4 uppercase tracking-wider font-medium">
                — {t(`${member.slug}.title`)}
              </p>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-10">
              <div className="flex flex-col gap-4 text-start">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                  {t("labels.overview")}
                </h2>

                <div className="rounded-3xl border border-border/50 bg-card p-6 sm:p-8 space-y-4 text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
                  <p>{t(`${member.slug}.overviewP1`)}</p>
                  <p>{t(`${member.slug}.overviewP2`)}</p>
                  {memberMessages.overviewP3 && (
                    <p>{t(`${member.slug}.overviewP3`)}</p>
                  )}
                </div>
              </div>

              <Reveal delay={75} className="flex flex-col gap-4 text-start">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                  {t("labels.expertise")}
                </h2>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  {specialties.map((spec, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl border border-border/50 bg-card hover:border-foreground/40 hover:bg-accent/30 transition-colors text-start"
                    >
                      <p className="text-sm font-medium text-foreground leading-snug">
                        {spec}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-8 text-start">
              <div className="rounded-3xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col gap-5 shadow-xs">
                <h3 className="text-xl font-medium tracking-tight text-foreground">
                  {t("labels.technologies")}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-muted/40 border border-border/60 text-xs font-mono text-foreground/90 hover:border-foreground/40 hover:bg-muted/70 transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Reveal delay={80} className="rounded-3xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col gap-6 shadow-xs">
                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground font-semibold">
                    {t("labels.workWith")}
                  </span>
                  <h3 className="text-xl font-medium tracking-tight text-foreground">
                    {t("labels.workWithDesc")}
                  </h3>
                </div>

                <div className="space-y-3 pt-2 text-xs font-mono text-muted-foreground border-t border-border/40">
                  <div className="flex items-center justify-between py-1">
                    <span>{t("labels.department")}:</span>
                    <span className="font-sans font-medium text-foreground">{t(`${member.slug}.department`)}</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span>{t("labels.location")}:</span>
                    <span className="font-sans font-medium text-foreground">{t("labels.locationVal")}</span>
                  </div>
                </div>

                <Link
                  href={`/contact?team=${member.slug}`}
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "rounded-full w-full justify-center gap-2 bg-foreground text-background hover:bg-foreground/90 font-semibold text-xs tracking-wider uppercase"
                  )}
                >
                  <span>{t("labels.discussProject")}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </Link>
              </Reveal>
            </div>
          </div>

          <Reveal className="flex flex-col gap-6 pt-10 border-t border-border/40">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                {t("labels.allMembers")}
              </h3>
              <Link
                href="/team"
                className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5 group"
              >
                <span>{t("labels.back")}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
              {otherMembers.map((other) => {
                const shortKey = other.slug.split("_")[0]
                return (
                  <Link
                    key={other.slug}
                    href={`/team/${other.slug}`}
                    className="group flex flex-col items-center text-center p-4 rounded-2xl border border-border/50 bg-card hover:border-foreground/40 hover:shadow-sm transition-colors duration-200"
                  >
                    <div className="relative w-14 h-14 rounded-2xl bg-muted/60 border border-border/50 flex items-center justify-center p-2.5 mb-3 group-hover:scale-105 group-hover:border-foreground/30 transition-transform">
                      <Image
                        src={other.image}
                        alt={tTeam(`members.${shortKey}.name`)}
                        width={42}
                        height={42}
                        sizes="56px"
                        className="object-contain max-h-full max-w-full drop-shadow-xs"
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground truncate w-full group-hover:text-foreground">
                      {tTeam(`members.${shortKey}.name`)}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate w-full font-mono mt-0.5">
                      {tTeam(`members.${shortKey}.role`)}
                    </span>
                  </Link>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
