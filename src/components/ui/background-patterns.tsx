import React from "react"
import { cn } from "@/lib/utils"

interface TechGridProps {
  className?: string
  variant?: "light" | "dark" | "auto"
  mask?: "hero" | "faded" | "top" | "none"
}

/**
 * Architectural background grid with edge-vignette falloff using single-pass gradients instead of mask layers.
 */
export function TechGrid({
  className,
  variant = "auto",
  mask = "hero",
}: TechGridProps) {
  const fadeColor = variant === "dark" ? "var(--foreground)" : "var(--background)"

  const fadeGradient =
    mask === "hero"
      ? `radial-gradient(ellipse 80% 65% at 50% 25%, transparent 30%, ${fadeColor} 80%)`
      : mask === "faded"
      ? `radial-gradient(circle at center, transparent 35%, ${fadeColor} 78%)`
      : mask === "top"
      ? `radial-gradient(ellipse 100% 80% at 50% 0%, transparent 40%, ${fadeColor} 82%)`
      : undefined

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none select-none overflow-hidden",
        variant === "dark" ? "bg-tech-grid-dark" : "bg-tech-grid",
        className
      )}
    >
      {fadeGradient && (
        <div
          className="absolute inset-0"
          style={{ backgroundImage: fadeGradient }}
        />
      )}
    </div>
  )
}

/**
 * Network topology graph representing distributed software systems and nodes.
 */
export function NodeTopologyGraph({
  className,
  color = "foreground",
}: {
  className?: string
  color?: "foreground" | "background"
}) {
  const isBg = color === "background"

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none select-none overflow-hidden",
        isBg ? "text-background" : "text-foreground",
        className
      )}
    >
      <svg
        className="w-full h-full opacity-[0.08]"
        viewBox="0 0 1000 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="150" y1="180" x2="380" y2="120" stroke="currentColor" strokeWidth="1" />
        <line x1="380" y1="120" x2="620" y2="240" stroke="currentColor" strokeWidth="1" />
        <line x1="620" y1="240" x2="850" y2="180" stroke="currentColor" strokeWidth="1" />
        <line x1="380" y1="120" x2="480" y2="380" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="480" y1="380" x2="720" y2="420" stroke="currentColor" strokeWidth="1" />
        <line x1="620" y1="240" x2="720" y2="420" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="150" y1="180" x2="260" y2="440" stroke="currentColor" strokeWidth="1" />
        <line x1="260" y1="440" x2="480" y2="380" stroke="currentColor" strokeWidth="1" />

        <circle cx="150" cy="180" r="4" fill="currentColor" />
        <circle cx="380" cy="120" r="5" fill="currentColor" />
        <circle cx="620" cy="240" r="5" fill="currentColor" />
        <circle cx="850" cy="180" r="4" fill="currentColor" />
        <circle cx="480" cy="380" r="4.5" fill="currentColor" />
        <circle cx="720" cy="420" r="4" fill="currentColor" />
        <circle cx="260" cy="440" r="3.5" fill="currentColor" />

        <circle cx="380" cy="120" r="14" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" opacity="0.5" />
        <circle cx="620" cy="240" r="16" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" opacity="0.5" />
      </svg>
    </div>
  )
}

export type GlowPosition =
  | "top"
  | "bottom"
  | "center"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "split"
  | "random"

export type GlowVariant = "default" | "drift" | "aurora" | "spotlight" | "dual"

interface AmbientGlowProps {
  className?: string
  position?: GlowPosition
  variant?: GlowVariant
  animated?: boolean
}

const GLOW_GRADIENTS: Record<GlowPosition, string> = {
  top: "radial-gradient(60% 45% at 50% 10%, rgba(225, 88, 19, 0.16), rgba(238, 118, 57, 0.08) 45%, transparent 75%)",
  bottom: "radial-gradient(60% 45% at 50% 90%, rgba(225, 88, 19, 0.15), rgba(245, 158, 11, 0.07) 45%, transparent 75%)",
  center: "radial-gradient(55% 50% at 50% 50%, rgba(225, 88, 19, 0.14), rgba(245, 158, 11, 0.06) 50%, transparent 75%)",
  "top-left": "radial-gradient(50% 48% at 15% 15%, rgba(225, 88, 19, 0.15), rgba(238, 118, 57, 0.07) 48%, transparent 75%)",
  "top-right": "radial-gradient(50% 48% at 85% 15%, rgba(225, 88, 19, 0.15), rgba(238, 118, 57, 0.07) 48%, transparent 75%)",
  "bottom-left": "radial-gradient(50% 48% at 15% 85%, rgba(225, 88, 19, 0.15), rgba(245, 158, 11, 0.07) 48%, transparent 75%)",
  "bottom-right": "radial-gradient(50% 48% at 85% 85%, rgba(225, 88, 19, 0.15), rgba(245, 158, 11, 0.07) 48%, transparent 75%)",
  split:
    "radial-gradient(42% 45% at 12% 25%, rgba(225, 88, 19, 0.14), transparent 72%), radial-gradient(42% 45% at 88% 75%, rgba(245, 158, 11, 0.11), transparent 72%)",
  random: "radial-gradient(55% 50% at 50% 25%, rgba(225, 88, 19, 0.14), rgba(251, 146, 60, 0.07) 50%, transparent 75%)",
}

/**
 * Multi-stop ambient brand glow rendered via static CSS radial gradients without GPU filter blurs.
 */
export function AmbientGlow({
  className,
  position = "center",
}: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none select-none overflow-hidden opacity-75 dark:opacity-100",
        className
      )}
      style={{ backgroundImage: GLOW_GRADIENTS[position] || GLOW_GRADIENTS.center }}
    />
  )
}
