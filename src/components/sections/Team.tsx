import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { Section, SectionHeader } from "@/components/ui/section"
import { brandRich } from "@/lib/rich-text"
import { ArrowRight } from "lucide-react"
import { TEAM_MEMBERS_DATA } from "@/lib/team-data"

interface TeamProps {
  showHeader?: boolean
}

export async function Team({ showHeader = true }: TeamProps) {
  const t = await getTranslations("Team")
  const Heading = showHeader ? "h3" : "h2"

  const grid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full items-stretch">
      {TEAM_MEMBERS_DATA.map((member) => {
        const shortKey = member.slug.split("_")[0]
        return (
          <Link key={member.slug} href={`/team/${member.slug}`} className="block h-full group">
            <article className="h-full rounded-xl border border-border bg-card p-4 sm:p-5 flex items-center justify-between gap-3.5 transition-colors duration-150 hover:border-brand/50">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="size-12 rounded-lg bg-surface border border-border flex items-center justify-center p-2.5 shrink-0">
                  <Image
                    src={member.image}
                    alt={t(`members.${shortKey}.name`)}
                    width={40}
                    height={40}
                    sizes="48px"
                    className="object-contain max-h-full max-w-full"
                  />
                </div>

                <div className="min-w-0 space-y-0.5">
                  <Heading className="text-lg font-medium tracking-tight text-foreground group-hover:text-brand transition-colors truncate">
                    {t(`members.${shortKey}.name`)}
                  </Heading>
                  <p className="text-sm text-muted-foreground truncate">
                    {t(`members.${shortKey}.role`)}
                  </p>
                </div>
              </div>

              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-brand group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all shrink-0"
              />
            </article>
          </Link>
        )
      })}
    </div>
  )

  if (!showHeader) {
    return (
      <div id="team" className="w-full scroll-mt-24">
        {grid}
      </div>
    )
  }

  return (
    <Section id="team" surface="default" className="scroll-mt-24">
      <div className="flex flex-col gap-14 md:gap-16">
        <SectionHeader
          title={t.rich("title", brandRich)}
          description={t("subtitle")}
          action={
            <Link
              href="/team"
              className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-foreground hover:text-brand transition-colors"
            >
              <span>{t("explore")}</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              />
            </Link>
          }
        />
        {grid}
      </div>
    </Section>
  )
}
