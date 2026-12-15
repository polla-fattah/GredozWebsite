import { getLocale, getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"
import { BrandLogo } from "@/components/ui/brand-logo"
import { EditorialSketch } from "@/components/ui/editorial-sketch"
import { ArrowRight } from "lucide-react"

export async function Footer() {
  const [t, tContactInfo, tHero, locale] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("ContactPage.info"),
    getTranslations("Hero"),
    getLocale(),
  ])

  const pages = [
    { label: t("home"), href: "/" },
    { label: t("services"), href: "/services" },
    { label: t("about"), href: "/about" },
    { label: t("team"), href: "/team" },
    { label: t("contact"), href: "/contact" },
  ]

  const solutions = [
    { label: t("software"), href: "/services#software" },
    { label: t("hardware"), href: "/services#hardware" },
    { label: t("data"), href: "/services#data" },
    { label: t("howWeWork"), href: "/services#how-we-work" },
  ]

  const sections = [
    { label: t("whyGredoz"), href: "/#why-gredoz" },
    { label: t("partnership"), href: "/#engagement" },
    { label: t("faq"), href: "/#faq" },
  ]

  return (
    <footer
      id="footer"
      className="bg-background text-foreground pt-16 md:pt-24 pb-12 border-t border-border"
    >
      <div className="container max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 md:pb-16 mb-12 md:mb-14 border-b border-border">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-snug max-w-md text-balance">
              {tHero("headline")}
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-brand hover:text-brand-hover transition-colors w-fit"
            >
              <span>{tHero("talkToUs")}</span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <EditorialSketch
              lightSrc="/images/sketches/footer-light.png"
              darkSrc="/images/sketches/footer-dark.png"
              width={1344}
              height={249}
              sizes="(max-width: 1024px) 90vw, 576px"
              flipRtl
              className="w-full max-w-md lg:max-w-xl lg:ms-auto"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-border">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <BrandLogo locale={locale} className="h-11 sm:h-12" />
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {t("tagline")}
            </p>
            <div className="flex flex-col items-start gap-1.5 pt-1 text-sm md:text-xs text-muted-foreground">
              <a
                href={`mailto:${tContactInfo("emailAddress")}`}
                dir="ltr"
                className="min-h-10 md:min-h-0 inline-flex items-center hover:text-brand transition-colors w-fit"
              >
                {tContactInfo("emailAddress")}
              </a>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 w-fit" dir="ltr">
                <a
                  href={`tel:${tContactInfo("phone1Raw")}`}
                  className="min-h-10 md:min-h-0 inline-flex items-center hover:text-foreground transition-colors"
                >
                  {tContactInfo("phone1")}
                </a>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <a
                  href={`tel:${tContactInfo("phone2Raw")}`}
                  className="min-h-10 md:min-h-0 inline-flex items-center hover:text-foreground transition-colors"
                >
                  {tContactInfo("phone2")}
                </a>
              </div>
              <span className="text-muted-foreground/80 pt-1">
                {tContactInfo("locationAddress")}
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h2 className="text-xs font-semibold text-foreground/80">
              {t("pagesTitle")}
            </h2>
            <ul className="flex flex-col gap-0.5 md:gap-2.5">
              {pages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="py-2 md:py-0 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h2 className="text-xs font-semibold text-foreground/80">
              {t("solutionsTitle")}
            </h2>
            <ul className="flex flex-col gap-0.5 md:gap-2.5">
              {solutions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="py-2 md:py-0 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h2 className="text-xs font-semibold text-foreground/80">
              {t("sectionsTitle")}
            </h2>
            <ul className="flex flex-col gap-0.5 md:gap-2.5">
              {sections.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="py-2 md:py-0 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground pt-6">
          <p>{t("copyright")}</p>
          <p>{t("workingHours")}</p>
        </div>
      </div>
    </footer>
  )
}
