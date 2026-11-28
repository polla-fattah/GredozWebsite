import { NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { pickMessages } from "@/i18n/pick"
import { TeamPageClient } from "./_team-page-client"

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages() as Record<string, unknown>;
  const teamMessages = {
    ...pickMessages(messages, ["TeamPage", "Team"]),
    AboutPage: {
      cta: ((messages.AboutPage as { cta?: Record<string, unknown> } | undefined)?.cta) ?? {},
    },
  };

  return (
    <NextIntlClientProvider locale={locale} messages={teamMessages}>
      <TeamPageClient />
    </NextIntlClientProvider>
  )
}
