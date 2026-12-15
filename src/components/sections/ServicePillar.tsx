import { Link } from "@/i18n/routing"
import { Reveal } from "@/components/ui/reveal"
import { ArrowRight, type LucideIcon } from "lucide-react"

export interface ServicePillarItem {
  title: string
  desc: string
}

interface ServicePillarProps {
  id: string
  title: string
  description: string
  ctaLabel: string
  items: ServicePillarItem[]
  icon: LucideIcon
}

/**
 * Reusable open-layout service discipline band with spacious deliverable sub-grid and contact link.
 */
export function ServicePillar({
  id,
  title,
  description,
  ctaLabel,
  items,
  icon: Icon,
}: ServicePillarProps) {
  return (
    <Reveal className="py-12 md:py-16 border-t border-border first:border-t-0 first:pt-0 last:pb-0">
      <div
        id={id}
        className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
      >
        <div className="lg:col-span-4 space-y-5">
          <Icon aria-hidden="true" className="w-5 h-5 text-brand stroke-[1.75]" />
          <div className="space-y-3">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
              {title}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
          <Link
            href={`/contact?service=${id}`}
            className="group inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm font-medium text-brand hover:text-brand-hover transition-colors pt-1"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {items.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <h4 className="text-base font-medium text-foreground tracking-tight">
                {item.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
