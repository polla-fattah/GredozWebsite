import Image from "next/image"
import { cn } from "@/lib/utils"

interface EditorialSketchProps {
  lightSrc: string
  darkSrc: string
  width: number
  height: number
  sizes?: string
  eager?: boolean
  className?: string
  flipRtl?: boolean
}

/**
 * Theme-aware decorative hand-drawn ink sketch with transparent background.
 */
export function EditorialSketch({
  lightSrc,
  darkSrc,
  width,
  height,
  sizes = "(max-width: 640px) 70vw, 340px",
  eager = false,
  className,
  flipRtl = false,
}: EditorialSketchProps) {
  const rtlClass = flipRtl ? "rtl:-scale-x-100" : ""
  const loading = eager ? "eager" : "lazy"
  const fetchPriority = eager ? "high" : undefined

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none overflow-hidden", className)}
    >
      <Image
        src={lightSrc}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={cn("block dark:hidden w-full h-auto", rtlClass)}
      />
      <Image
        src={darkSrc}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={cn("hidden dark:block w-full h-auto", rtlClass)}
      />
    </div>
  )
}
