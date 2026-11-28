import { Metadata } from "next"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import { pickMessages } from "@/i18n/pick"
import { findTeamMember, TEAM_MEMBERS_DATA } from "@/lib/team-data"

export async function generateStaticParams() {
  const params: { slug: string }[] = []
  for (const m of TEAM_MEMBERS_DATA) {
    params.push({ slug: m.slug })
    for (const alias of m.aliases) {
      if (alias !== m.slug) {
        params.push({ slug: alias })
      }
    }
  }
  return params
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const member = findTeamMember(slug)

  if (!member) return {}

  const t = await getTranslations({ locale, namespace: "TeamDetails" })
  const title = t(`${member.slug}.title`)
  const role = t(`${member.slug}.role`)
  const description = t(`${member.slug}.overviewP1`)

  return {
    title: `${title} — ${role} | ${locale === "en" ? "Gredoz" : "گرێدۆز"}`,
    description,
    openGraph: {
      title: `${title} — ${role}`,
      description,
      images: [{ url: member.image, alt: title }]
    },
    twitter: {
      title: `${title} — ${role}`,
      description,
      images: [member.image]
    }
  }
}

export default async function Layout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages() as Record<string, unknown>;
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={pickMessages(messages, ["TeamDetails", "Team"])}
    >
      {children}
    </NextIntlClientProvider>
  )
}
