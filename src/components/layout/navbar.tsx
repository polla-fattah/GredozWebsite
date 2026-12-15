"use client"

import { useState, useEffect, useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import { Link, usePathname } from "@/i18n/routing"
import { BrandLogo } from "@/components/ui/brand-logo"
import { ThemeToggle } from "../ThemeToggle"
import { LanguageSwitcher } from "../LanguageSwitcher"
import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTrigger,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer"

export function Navbar() {
  const t = useTranslations("Navbar")
  const pathname = usePathname()
  const locale = useLocale()

  const [isScrolled, setIsScrolled] = useState(false)
  const scrolledRef = useRef(false)

  useEffect(() => {
    const updateScrollState = () => {
      const next = window.scrollY > 10
      if (scrolledRef.current !== next) {
        scrolledRef.current = next
        setIsScrolled(next)
      }
    }

    updateScrollState()
    window.addEventListener("scroll", updateScrollState, { passive: true })
    return () => window.removeEventListener("scroll", updateScrollState)
  }, [])

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/"
    }
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/services", label: t("services") },
    { href: "/about", label: t("about") },
    { href: "/team", label: t("team") },
  ]

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-200",
        isScrolled
          ? "bg-background md:bg-background/85 md:backdrop-blur-md border-b border-border/80"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <Drawer shouldScaleBackground={false}>
        <div className="container relative z-10 flex h-16 max-w-7xl mx-auto items-center justify-between px-5 sm:px-6">
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo locale={locale} eager className="h-7 sm:h-8" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-8 text-sm font-medium"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-1 transition-colors",
                    active
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-brand rounded-full"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <DrawerTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "md:hidden size-8 shrink-0"
              )}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Toggle navigation menu</span>
            </DrawerTrigger>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "brand", size: "sm" }),
                "hidden md:inline-flex px-4 h-9 text-xs font-semibold"
              )}
            >
              {t("getStarted")}
            </Link>
          </div>
        </div>

        <DrawerContent>
          <div className="px-6 pb-8 pt-3">
            <div className="flex items-center justify-between pb-2">
              <DrawerTitle className="sr-only">Navigation Menu</DrawerTitle>
              <DrawerDescription className="sr-only">
                Site navigation links
              </DrawerDescription>
              <DrawerClose asChild>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "ms-auto size-9 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </DrawerClose>
            </div>
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-border"
            >
              {navLinks.map((item) => {
                const active = isActive(item.href)
                return (
                  <DrawerClose key={item.href} asChild>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 text-xl font-medium transition-colors",
                        active
                          ? "text-brand font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </DrawerClose>
                )
              })}
              <div className="pt-5">
                <DrawerClose asChild>
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "brand", size: "lg" }),
                      "w-full h-12 text-sm font-semibold"
                    )}
                  >
                    {t("getStarted")}
                  </Link>
                </DrawerClose>
              </div>
            </nav>
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  )
}
