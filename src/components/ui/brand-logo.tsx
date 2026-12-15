import Image from "next/image"
import { getBrandLogo } from "@/lib/logo"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  locale: string
  className?: string
  eager?: boolean
}

/**
 * Theme-aware Gredoz brand wordmark rendering light and dark variants without hydration flash.
 */
export function BrandLogo({ locale, className, eager = false }: BrandLogoProps) {
  const lightLogo = getBrandLogo(locale, "light")
  const darkLogo = getBrandLogo(locale, "dark")
  const loading = eager ? "eager" : "lazy"
  const fetchPriority = eager ? "high" : undefined

  return (
    <>
      <Image
        src={lightLogo.src}
        alt="Gredoz"
        width={lightLogo.width}
        height={lightLogo.height}
        unoptimized
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={cn(
          "block dark:hidden w-auto hover:opacity-80 transition-opacity",
          className
        )}
      />
      <Image
        src={darkLogo.src}
        alt="Gredoz"
        width={darkLogo.width}
        height={darkLogo.height}
        unoptimized
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={cn(
          "hidden dark:block w-auto hover:opacity-80 transition-opacity",
          className
        )}
      />
    </>
  )
}
