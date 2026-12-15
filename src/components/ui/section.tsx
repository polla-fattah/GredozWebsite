import { type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

export type SectionSurface = "default" | "subtle"
export type SectionPadding = "default" | "compact"
export type SectionBorder = boolean | "top" | "bottom"

interface SectionProps {
  id?: string
  surface?: SectionSurface
  padding?: SectionPadding
  bordered?: SectionBorder
  animate?: boolean
  className?: string
  children: ReactNode
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-background text-foreground",
  subtle: "bg-surface text-foreground",
}

const PADDING_CLASSES: Record<SectionPadding, string> = {
  default: "py-20 sm:py-24 md:py-28 lg:py-32",
  compact: "py-14 sm:py-16 md:py-20",
}

function getBorderClass(bordered: SectionBorder): string | undefined {
  if (bordered === true) return "border-y border-border"
  if (bordered === "top") return "border-t border-border"
  if (bordered === "bottom") return "border-b border-border"
  return undefined
}

/**
 * Shared theme-consistent section shell with generous whitespace and optional bidirectional blur-fade reveal.
 */
export function Section({
  id,
  surface = "default",
  padding = "default",
  bordered = false,
  animate = true,
  className,
  children,
}: SectionProps) {
  const inner = (
    <div className="container max-w-7xl mx-auto px-5 sm:px-6">{children}</div>
  )

  return (
    <section
      id={id}
      className={cn(
        "relative overflow-x-clip",
        SURFACE_CLASSES[surface],
        PADDING_CLASSES[padding],
        getBorderClass(bordered),
        className
      )}
    >
      {animate ? <Reveal>{inner}</Reveal> : inner}
    </section>
  )
}

interface SectionHeaderProps {
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  align?: "start" | "split"
  className?: string
}

/**
 * Quiet section header with balanced display title, optional description, and optional split action link.
 */
export function SectionHeader({
  title,
  description,
  action,
  align = "split",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "split" && "lg:flex-row lg:items-end lg:justify-between",
        className
      )}
    >
      <div className="max-w-xl space-y-4">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.14] text-balance text-foreground">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
