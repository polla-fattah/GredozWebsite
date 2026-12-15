"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"
import { Check, Loader2, Send } from "lucide-react"

export interface ContactServiceOption {
  id: "software" | "hardware" | "data" | "not_sure"
  label: string
}

export interface ContactFormLabels {
  fullName: string
  fullNamePlaceholder: string
  emailOrPhone: string
  emailOrPhonePlaceholder: string
  company: string
  companyPlaceholder: string
  service: string
  message: string
  messagePlaceholder: string
  submit: string
  submitting: string
  successTitle: string
  successDesc: string
  sendAnother: string
  submitError: string
  emailFallback: string
  phoneFallback: string
}

export interface ContactFormErrors {
  nameRequired: string
  contactRequired: string
  serviceRequired: string
  messageMin: string
}

interface ContactFormProps {
  labels: ContactFormLabels
  errorsText: ContactFormErrors
  serviceOptions: ContactServiceOption[]
}

const VALID_SERVICE_IDS = new Set(["software", "hardware", "data", "not_sure"])

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-brand ms-0.5">
      *
    </span>
  )
}

export function ContactForm({
  labels,
  errorsText,
  serviceOptions,
}: ContactFormProps) {
  const searchParams = useSearchParams()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitFailed, setSubmitFailed] = useState(false)

  const queryService = searchParams.get("service")?.toLowerCase() ?? ""
  const initialService = VALID_SERVICE_IDS.has(queryService) ? queryService : ""

  const contactSchema = useMemo(
    () =>
      z.object({
        fullName: z.string().min(2, { message: errorsText.nameRequired }),
        emailOrPhone: z.string().min(4, { message: errorsText.contactRequired }),
        company: z.string().optional(),
        service: z.string().min(1, { message: errorsText.serviceRequired }),
        message: z.string().min(10, { message: errorsText.messageMin }),
      }),
    [errorsText]
  )

  type ContactFormData = z.infer<typeof contactSchema>

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      emailOrPhone: "",
      company: "",
      service: initialService,
      message: "",
    },
  })

  useEffect(() => {
    if (initialService) {
      setValue("service", initialService, { shouldValidate: false })
    }
  }, [initialService, setValue])

  const selectedService = useWatch({ control, name: "service" })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitFailed(false)
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@gredoz.krd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: data.fullName,
          "Contact (Email/Phone)": data.emailOrPhone,
          Company: data.company || "Not provided",
          "Service Needed": data.service,
          Message: data.message,
          _subject: `New Knot Request (${data.service}): ${data.fullName}`,
          _template: "box",
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        setSubmitFailed(true)
      }
    } catch {
      setSubmitFailed(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    reset({
      fullName: "",
      emailOrPhone: "",
      company: "",
      service: initialService,
      message: "",
    })
    setSubmitFailed(false)
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 sm:p-10 h-full flex flex-col items-center justify-center text-center gap-5">
        <div className="size-12 rounded-lg bg-brand/15 border border-brand/30 flex items-center justify-center text-brand">
          <Check aria-hidden="true" className="w-6 h-6 stroke-[2]" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h2 className="text-2xl font-medium tracking-tight text-foreground">
            {labels.successTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {labels.successDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className={cn(buttonVariants({ variant: "outline", size: "default" }), "mt-2")}
        >
          {labels.sendAnother}
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-card p-7 sm:p-9 h-full flex flex-col justify-between">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6 h-full">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="contact-fullName" className="block text-xs font-medium text-foreground">
              {labels.fullName}
              <RequiredMark />
            </label>
            <input
              id="contact-fullName"
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              placeholder={labels.fullNamePlaceholder}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
              {...register("fullName")}
              className={cn(
                "w-full h-11 rounded-lg border bg-background px-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
                errors.fullName ? "border-destructive" : "border-input"
              )}
            />
            {errors.fullName && (
              <p id="contact-fullName-error" role="alert" className="text-xs text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-company" className="block text-xs font-medium text-foreground">
              {labels.company}
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              placeholder={labels.companyPlaceholder}
              {...register("company")}
              className="w-full h-11 rounded-lg border border-input bg-background px-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-emailOrPhone" className="block text-xs font-medium text-foreground">
            {labels.emailOrPhone}
            <RequiredMark />
          </label>
          <input
            id="contact-emailOrPhone"
            type="text"
            dir="auto"
            autoComplete="email"
            spellCheck={false}
            required
            aria-required="true"
            placeholder={labels.emailOrPhonePlaceholder}
            aria-invalid={Boolean(errors.emailOrPhone)}
            aria-describedby={errors.emailOrPhone ? "contact-emailOrPhone-error" : undefined}
            {...register("emailOrPhone")}
            className={cn(
              "w-full h-11 rounded-lg border bg-background px-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
              errors.emailOrPhone ? "border-destructive" : "border-input"
            )}
          />
          {errors.emailOrPhone && (
            <p id="contact-emailOrPhone-error" role="alert" className="text-xs text-destructive">
              {errors.emailOrPhone.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <span id="contact-service-label" className="block text-xs font-medium text-foreground">
            {labels.service}
            <RequiredMark />
          </span>
          <div
            role="group"
            aria-labelledby="contact-service-label"
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {serviceOptions.map((option) => {
              const active = selectedService === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setValue("service", option.id, { shouldValidate: true })
                  }
                  className={cn(
                    "cursor-pointer h-11 px-3 rounded-lg border text-base sm:text-sm transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
                    active
                      ? "bg-brand-subtle text-foreground border-brand font-medium"
                      : errors.service
                        ? "bg-background text-muted-foreground border-destructive hover:text-foreground"
                        : "bg-background text-muted-foreground border-input hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          {errors.service && (
            <p id="contact-service-error" role="alert" className="text-xs text-destructive">
              {errors.service.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5 flex-1 flex flex-col">
          <label htmlFor="contact-message" className="block text-xs font-medium text-foreground">
            {labels.message}
            <RequiredMark />
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            aria-required="true"
            placeholder={labels.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            {...register("message")}
            className={cn(
              "w-full flex-1 min-h-[128px] rounded-lg border bg-background p-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors resize-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
              errors.message ? "border-destructive" : "border-input"
            )}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>

        {submitFailed && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs text-foreground space-y-2"
          >
            <p className="font-medium">{labels.submitError}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href={`mailto:${labels.emailFallback}`} dir="ltr" className="underline">
                {labels.emailFallback}
              </a>
              <a href={`tel:${labels.phoneFallback}`} dir="ltr" className="underline">
                {labels.phoneFallback}
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            buttonVariants({ variant: "brand", size: "lg" }),
            "w-full font-semibold"
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="w-4 h-4 animate-spin" />
              <span>{labels.submitting}</span>
            </>
          ) : (
            <>
              <span>{labels.submit}</span>
              <Send aria-hidden="true" className="w-4 h-4 rtl:rotate-180" />
            </>
          )}
        </button>
      </form>
    </div>
  )
}
