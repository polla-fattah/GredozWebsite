import type { Metadata } from "next"
import { Suspense } from "react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { PageHero } from "@/components/ui/page-hero"
import { Section, SectionHeader } from "@/components/ui/section"
import { ContactInfo } from "@/components/sections/ContactInfo"
import {
  ContactForm,
  type ContactServiceOption,
} from "@/components/sections/ContactForm"
import { brandRich } from "@/lib/rich-text"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata.Contact" })

  return buildPageMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
  })
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [t, tNav, tFooter] = await Promise.all([
    getTranslations("ContactPage"),
    getTranslations("Navbar"),
    getTranslations("Footer"),
  ])
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav("home"), path: "" },
    { name: tFooter("contact"), path: "/contact" },
  ])

  const serviceOptions: ContactServiceOption[] = [
    { id: "software", label: t("form.services.software") },
    { id: "hardware", label: t("form.services.hardware") },
    { id: "data", label: t("form.services.data") },
    { id: "not_sure", label: t("form.services.not_sure") },
  ]

  const processSteps = [
    { title: t("process.step1_title"), desc: t("process.step1_desc") },
    { title: t("process.step2_title"), desc: t("process.step2_desc") },
    { title: t("process.step3_title"), desc: t("process.step3_desc") },
  ]

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <PageHero
        title={t.rich("title", brandRich)}
        subtitle={t("subtitle")}
      />

      <Section surface="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-xl border border-border bg-card p-8 min-h-[420px]" />
              }
            >
              <ContactForm
                labels={{
                  fullName: t("form.fullName"),
                  fullNamePlaceholder: t("form.fullNamePlaceholder"),
                  emailOrPhone: t("form.emailOrPhone"),
                  emailOrPhonePlaceholder: t("form.emailOrPhonePlaceholder"),
                  company: t("form.company"),
                  companyPlaceholder: t("form.companyPlaceholder"),
                  service: t("form.service"),
                  message: t("form.message"),
                  messagePlaceholder: t("form.messagePlaceholder"),
                  submit: t("form.submit"),
                  submitting: t("form.submitting"),
                  successTitle: t("form.successTitle"),
                  successDesc: t("form.successDesc"),
                  sendAnother: t("form.sendAnother"),
                  submitError: t("form.submitError"),
                  emailFallback: t("info.emailAddress"),
                  phoneFallback: t("info.phone1Raw"),
                }}
                errorsText={{
                  nameRequired: t("errors.nameRequired"),
                  contactRequired: t("errors.contactRequired"),
                  serviceRequired: t("errors.serviceRequired"),
                  messageMin: t("errors.messageMin"),
                }}
                serviceOptions={serviceOptions}
              />
            </Suspense>
          </div>
        </div>
      </Section>

      <Section surface="subtle" bordered="top">
        <div className="flex flex-col gap-12 md:gap-14">
          <SectionHeader
            align="start"
            title={t.rich("process.title", brandRich)}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {processSteps.map((step) => (
              <div key={step.title} className="border-t border-border pt-7 space-y-2.5">
                <h3 className="text-lg font-medium text-foreground tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}
