import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Reveal } from "@/components/ui/reveal"
import { findTeamMember, TEAM_MEMBERS_DATA } from "@/lib/team-data"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react"

export async function generateStaticParams() {
  const params: { slug: string }[] = []
  for (const m of TEAM_MEMBERS_DATA) {
    params.push({ slug: m.slug })
    for (const alias of m.aliases) {
      params.push({ slug: alias })
    }
  }
  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const member = findTeamMember(slug)

  if (!member) return {}

  const t = await getTranslations({ locale, namespace: "TeamDetails" })
  const title = t(`${member.slug}.title`)
  const role = t(`${member.slug}.role`)
  const description = t(`${member.slug}.overviewP1`)
  const brandName = locale === "en" ? "Gredoz" : "گرێدۆز"

  return buildPageMetadata({
    locale,
    path: `/team/${member.slug}`,
    title: `${title} — ${role} | ${brandName}`,
    ogTitle: `${title} — ${role}`,
    description,
    image: { url: member.image, alt: title },
  })
}

export default async function TeamMemberDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const member = findTeamMember(slug)
  if (!member) {
    notFound()
  }

  const [t, tTeam, tNav] = await Promise.all([
    getTranslations("TeamDetails"),
    getTranslations("Team"),
    getTranslations("Navbar"),
  ])
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav("home"), path: "" },
    { name: tNav("team"), path: "/team" },
    { name: t(`${member.slug}.title`), path: `/team/${member.slug}` },
  ])

  const rawSpecialties = t.raw(`${member.slug}.specialties`)
  const specialties = Array.isArray(rawSpecialties)
    ? (rawSpecialties as string[])
    : member.specialties

  const rawTechnologies = t.raw(`${member.slug}.technologies`)
  const technologies = Array.isArray(rawTechnologies)
    ? (rawTechnologies as string[])
    : member.technologies

  const hasOverviewP3 = t.has(`${member.slug}.overviewP3`)
  const otherMembers = TEAM_MEMBERS_DATA.filter((m) => m.slug !== member.slug)

  return (
    <article className="bg-background text-foreground pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <div className="max-w-3xl mx-auto px-5 sm:px-6 flex flex-col gap-10 md:gap-14">
        <div>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm text-muted-foreground hover:text-brand transition-colors"
          >
            <ArrowLeft aria-hidden="true" className="w-4 h-4 rtl:rotate-180" />
            <span>{t("labels.back")}</span>
          </Link>
        </div>

        <header className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="size-16 sm:size-20 rounded-xl bg-surface border border-border flex items-center justify-center p-3 shrink-0">
            <Image
              src={member.image}
              alt={t(`${member.slug}.title`)}
              width={64}
              height={64}
              sizes="80px"
              loading="eager"
              fetchPriority="high"
              className="object-contain max-h-full max-w-full"
            />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-balance text-foreground">
              {t(`${member.slug}.title`)}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground">
              <span className="text-brand font-medium">{t(`${member.slug}.role`)}</span>
              <span aria-hidden="true"> · </span>
              <span>{t(`${member.slug}.department`)}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground pt-0.5">
              <span>{t(`${member.slug}.experience`)}</span>
              <span aria-hidden="true">·</span>
              <span>{t("labels.locationVal")}</span>
              {member.github && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-11 sm:min-h-0 text-foreground hover:text-brand transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </>
              )}
            </div>
          </div>
        </header>

        <Reveal as="section" className="border-t border-border pt-10 space-y-5">
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            {t("labels.overview")}
          </h2>
          <div className="space-y-5 text-base sm:text-lg text-muted-foreground leading-[1.85]">
            <p>{t(`${member.slug}.overviewP1`)}</p>
            <p>{t(`${member.slug}.overviewP2`)}</p>
            {hasOverviewP3 && <p>{t(`${member.slug}.overviewP3`)}</p>}
          </div>
        </Reveal>

        <Reveal as="section" className="border-t border-border pt-10 space-y-5">
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            {t("labels.expertise")}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
            {specialties.map((spec) => (
              <li key={spec} className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/90">
                <Check aria-hidden="true" className="w-4 h-4 text-brand shrink-0 mt-1 stroke-[2.25]" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="section" className="border-t border-border pt-10 space-y-5">
          <h2 className="text-xl font-medium tracking-tight text-foreground">
            {t("labels.technologies")}
          </h2>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-md bg-surface border border-border text-xs sm:text-sm font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="border-t border-border pt-12 space-y-6">
          <nav aria-label={t("labels.allMembers")} className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-medium tracking-tight text-foreground">
                {t("labels.allMembers")}
              </h2>
              <Link
                href="/team"
                className="inline-flex items-center min-h-11 md:min-h-0 text-sm text-muted-foreground hover:text-brand transition-colors"
              >
                {t("labels.back")}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {otherMembers.map((other) => {
                const shortKey = other.slug.split("_")[0]
                return (
                  <Link
                    key={other.slug}
                    href={`/team/${other.slug}`}
                    className="group flex items-center gap-3.5 p-3 rounded-lg hover:bg-surface transition-colors"
                  >
                    <div className="size-10 rounded-md bg-surface border border-border flex items-center justify-center p-1.5 shrink-0">
                      <Image
                        src={other.image}
                        alt={tTeam(`members.${shortKey}.name`)}
                        width={28}
                        height={28}
                        sizes="40px"
                        className="object-contain max-h-full max-w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground group-hover:text-brand transition-colors truncate">
                        {tTeam(`members.${shortKey}.name`)}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {tTeam(`members.${shortKey}.role`)}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </nav>
        </Reveal>
      </div>
    </article>
  )
}
