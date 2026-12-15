import { type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { AmbientGlow, TechGrid } from "@/components/ui/background-patterns"

interface PageHeroProps {
  title: ReactNode
  subtitle?: ReactNode
  links?: ReactNode
  className?: string
}

/**
 * Spacious single-column editorial subpage header with balanced vertical rhythm and calm hierarchy.
 */
export function PageHero({
  title,
  subtitle,
  links,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-background text-foreground border-b border-border pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20",
        className
      )}
    >
      <TechGrid mask="top" className="opacity-50" />
      <AmbientGlow className="opacity-40" />
      <div className="container max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="max-w-3xl space-y-5 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.1] text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          {links && (
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
              {links}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
