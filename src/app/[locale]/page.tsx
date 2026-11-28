import { Hero } from "@/components/sections/Hero"
import { AboutStats } from "@/components/sections/AboutStats"
import { Services } from "@/components/sections/Services"
import { Process } from "@/components/sections/Process"
import { Features } from "@/components/sections/Features"
import { EngagementModels } from "@/components/sections/EngagementModels"
import { Faq } from "@/components/sections/Faq"
import { Cta } from "@/components/sections/Cta"

import { Metadata } from "next"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"
import { pickMessages } from "@/i18n/pick"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Metadata.Home" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages() as Record<string, unknown>;
  const homeMessages = {
    ...pickMessages(messages, [
      "Hero",
      "About",
      "Services",
      "Process",
      "Features",
      "Engagement",
      "Faq",
      "Cta",
    ]),
    AboutPage: {
      learnMore:
        ((messages.AboutPage as { learnMore?: string } | undefined)?.learnMore) ??
        "",
    },
  };

  return (
    <NextIntlClientProvider locale={locale} messages={homeMessages}>
      <div className="flex flex-col">
        <Hero />
        <AboutStats />
        <Services />
        <Process />
        <Features />
        <EngagementModels />
        <Faq />
        <Cta />
      </div>
    </NextIntlClientProvider>
  )
}
