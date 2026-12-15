import { getTranslations } from "next-intl/server"
import { cn } from "@/lib/utils"
import { PhoneActions } from "./PhoneActions"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

interface ScheduleEntry {
  day: string
  hours: string
}

export async function ContactInfo() {
  const t = await getTranslations("ContactPage.info")

  const rawSchedule = t.raw("schedule")
  const schedule = Array.isArray(rawSchedule) ? (rawSchedule as ScheduleEntry[]) : []

  const phones = [
    { display: t("phone1"), raw: t("phone1Raw") },
    { display: t("phone2"), raw: t("phone2Raw") },
  ]

  return (
    <div className="border-y border-border divide-y divide-border">
      <div className="py-6 flex items-start gap-4">
        <MapPin aria-hidden="true" className="w-4 h-4 text-brand shrink-0 mt-1 stroke-[1.75]" />
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground font-medium">
            {t("locationTitle")}
          </div>
          <div className="text-base font-medium text-foreground">
            {t("locationAddress")}
          </div>
          <p className="text-sm text-muted-foreground">{t("locationNote")}</p>
        </div>
      </div>

      <div className="py-6 flex items-start gap-4">
        <Mail aria-hidden="true" className="w-4 h-4 text-brand shrink-0 mt-1 stroke-[1.75]" />
        <div className="space-y-1">
          <div className="text-xs text-muted-foreground font-medium">
            {t("emailTitle")}
          </div>
          <a
            href={`mailto:${t("emailAddress")}`}
            dir="ltr"
            className="w-fit min-h-11 sm:min-h-0 inline-flex items-center text-base font-medium text-foreground hover:text-brand transition-colors"
          >
            {t("emailAddress")}
          </a>
        </div>
      </div>

      <div className="py-6 flex items-start gap-4">
        <Phone aria-hidden="true" className="w-4 h-4 text-brand shrink-0 mt-1 stroke-[1.75]" />
        <div className="w-full space-y-4">
          <div className="space-y-0.5">
            <div className="text-xs text-muted-foreground font-medium">
              {t("phoneTitle")}
            </div>
            <p className="text-sm text-muted-foreground">{t("phoneSubtitle")}</p>
          </div>

          <div className="flex flex-col gap-1">
            {phones.map((phone) => (
              <PhoneActions
                key={phone.raw}
                display={phone.display}
                raw={phone.raw}
                labels={{
                  copy: t("copyAction"),
                  copied: t("copiedAction"),
                  call: t("callAction"),
                  whatsapp: t("whatsappAction"),
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="py-6 flex items-start gap-4">
        <Clock aria-hidden="true" className="w-4 h-4 text-brand shrink-0 mt-1 stroke-[1.75]" />
        <div className="w-full space-y-3">
          <div className="text-xs text-muted-foreground font-medium">
            {t("hoursTitle")}
          </div>

          {schedule.length > 0 ? (
            <div className="divide-y divide-border/70 text-sm">
              {schedule.map((item, idx) => {
                const isClosed = idx > 0
                return (
                  <div
                    key={item.day}
                    className={cn(
                      "py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-4",
                      isClosed ? "text-muted-foreground" : "text-foreground"
                    )}
                  >
                    <span>{item.day}</span>
                    <span className="tabular-nums font-medium">{item.hours}</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <span className="text-sm font-medium text-foreground">{t("hoursValue")}</span>
          )}
        </div>
      </div>
    </div>
  )
}
