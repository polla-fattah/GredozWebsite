import { cn } from "@/lib/utils"

interface TechGridProps {
  className?: string
  mask?: "hero" | "top"
}

/**
 * Architectural background grid with subtle edge-vignette falloff.
 */
export function TechGrid({ className, mask = "hero" }: TechGridProps) {
  const fadeGradient =
    mask === "hero"
      ? "radial-gradient(ellipse 80% 65% at 50% 25%, transparent 25%, var(--background) 80%)"
      : "radial-gradient(ellipse 100% 80% at 50% 0%, transparent 35%, var(--background) 82%)"

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none select-none overflow-hidden bg-tech-grid",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundImage: fadeGradient }}
      />
    </div>
  )
}

interface AmbientGlowProps {
  className?: string
}

const TOP_GLOW =
  "radial-gradient(55% 40% at 50% 0%, rgba(225, 88, 19, 0.085), transparent 72%)"

/**
 * Subtle brand orange ambient gradient reserved for Hero backdrops.
 */
export function AmbientGlow({ className }: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none select-none overflow-hidden opacity-75 dark:opacity-100",
        className
      )}
      style={{ backgroundImage: TOP_GLOW }}
    />
  )
}
