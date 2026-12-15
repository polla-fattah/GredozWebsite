"use client"

import { useEffect, useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { cn } from "@/lib/utils"
import { Check, Copy, MessageCircle, Phone } from "lucide-react"

export interface PhoneActionLabels {
  copy: string
  copied: string
  call: string
  whatsapp: string
}

interface PhoneActionsProps {
  display: string
  raw: string
  labels: PhoneActionLabels
}

const TRIGGER_CLASS =
  "w-fit min-h-11 sm:min-h-9 inline-flex items-center rounded-md text-sm font-semibold text-foreground hover:text-brand transition-colors cursor-pointer"

/**
 * Phone number trigger offering copy, call, and WhatsApp actions via a desktop dropdown or a mobile bottom drawer.
 */
export function PhoneActions({ display, raw, labels }: PhoneActionsProps) {
  const [copied, setCopied] = useState(false)
  const waDigits = raw.replace(/^\+/, "")

  useEffect(() => {
    if (!copied) return
    const timerId = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timerId)
  }, [copied])

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(raw)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const callNumber = () => {
    window.location.href = `tel:${raw}`
  }

  const openWhatsApp = () => {
    window.open(`https://wa.me/${waDigits}`, "_blank", "noopener,noreferrer")
  }

  const actions = [
    {
      key: "copy",
      label: copied ? labels.copied : labels.copy,
      icon: copied ? Check : Copy,
      onSelect: copyNumber,
    },
    { key: "call", label: labels.call, icon: Phone, onSelect: callNumber },
    { key: "whatsapp", label: labels.whatsapp, icon: MessageCircle, onSelect: openWhatsApp },
  ]

  const triggerContent = <span dir="ltr">{display}</span>

  return (
    <>
      <div className="hidden md:block">
        <DropdownMenu>
          <DropdownMenuTrigger className={TRIGGER_CLASS}>{triggerContent}</DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {actions.map((action) => {
              const Icon = action.icon
              return (
                <DropdownMenuItem
                  key={action.key}
                  onClick={action.onSelect}
                  closeOnClick={action.key !== "copy"}
                  className="cursor-pointer gap-2.5 py-2"
                >
                  <Icon aria-hidden="true" className="text-muted-foreground" />
                  <span>{action.label}</span>
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="md:hidden">
        <Drawer shouldScaleBackground={false}>
          <DrawerTrigger className={TRIGGER_CLASS}>{triggerContent}</DrawerTrigger>
          <DrawerContent>
            <div className="px-6 pb-8 pt-5 space-y-4">
              <DrawerTitle className="text-center text-lg font-semibold" dir="ltr">
                {display}
              </DrawerTitle>
              <DrawerDescription className="sr-only">{display}</DrawerDescription>
              <div className="flex flex-col divide-y divide-border border-y border-border">
                {actions.map((action) => {
                  const Icon = action.icon
                  const button = (
                    <button
                      type="button"
                      onClick={action.onSelect}
                      className={cn(
                        "w-full flex items-center gap-3 py-4 text-base font-medium text-foreground hover:text-brand transition-colors cursor-pointer",
                        action.key === "copy" && copied && "text-brand"
                      )}
                    >
                      <Icon aria-hidden="true" className="w-4 h-4 text-muted-foreground" />
                      <span>{action.label}</span>
                    </button>
                  )
                  return action.key === "copy" ? (
                    <div key={action.key}>{button}</div>
                  ) : (
                    <DrawerClose key={action.key} asChild>
                      {button}
                    </DrawerClose>
                  )
                })}
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  )
}
