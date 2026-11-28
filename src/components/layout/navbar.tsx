"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { getBrandLogo } from "@/lib/logo";
import { ThemeToggle } from "../ThemeToggle";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTrigger,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";

export function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const locale = useLocale();

  const lightLogo = getBrandLogo(locale, "light");
  const darkLogo = getBrandLogo(locale, "dark");
  const [isScrolled, setIsScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const updateScrollState = () => {
      const next = window.scrollY > 10;
      if (scrolledRef.current !== next) {
        scrolledRef.current = next;
        setIsScrolled(next);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/90 via-background/55 to-transparent transition-opacity duration-300 ease-out",
          isScrolled ? "opacity-100 backdrop-blur-md" : "opacity-0",
        )}
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 28%, rgba(0, 0, 0, 0.72) 52%, rgba(0, 0, 0, 0.24) 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 28%, rgba(0, 0, 0, 0.72) 52%, rgba(0, 0, 0, 0.24) 78%, transparent 100%)",
        }}
      />
      <Drawer shouldScaleBackground={false}>
        <div className="container relative z-10 flex h-16 max-w-7xl mx-auto items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4 md:gap-2">
            <Link href="/" className="flex items-center">
              <Image
                src={lightLogo.src}
                alt="Gredoz Logo"
                width={lightLogo.width}
                height={lightLogo.height}
                unoptimized
                loading="lazy"
                decoding="async"
                className="block dark:hidden h-8 w-auto hover:opacity-80 transition-opacity"
              />
              <Image
                src={darkLogo.src}
                alt="Gredoz Logo"
                width={darkLogo.width}
                height={darkLogo.height}
                unoptimized
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="hidden dark:block h-8 w-auto hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-1 items-center justify-center gap-8 text-[13px] tracking-wide uppercase font-semibold">
            <Link
              href="/"
              className={cn(
                "transition-colors hover:text-foreground",
                isActive("/") ? "text-foreground" : "text-foreground/80",
              )}
            >
              {t("home")}
            </Link>
            <Link
              href="/services"
              className={cn(
                "transition-colors hover:text-foreground",
                isActive("/services")
                  ? "text-foreground"
                  : "text-foreground/80",
              )}
            >
              {t("services")}
            </Link>
            <Link
              href="/about"
              className={cn(
                "transition-colors hover:text-foreground",
                isActive("/about") ? "text-foreground" : "text-foreground/80",
              )}
            >
              {t("about")}
            </Link>
            <Link
              href="/team"
              className={cn(
                "transition-colors hover:text-foreground",
                isActive("/team") ? "text-foreground" : "text-foreground/80",
              )}
            >
              {t("team")}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <DrawerTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "md:hidden shrink-0",
              )}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </DrawerTrigger>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "hidden md:inline-flex rounded-xl px-6 h-10 text-[13px] tracking-wide font-semibold bg-foreground text-background hover:bg-foreground/90 transition-all",
              )}
            >
              {t("getStarted")}
            </Link>
          </div>
        </div>

        <DrawerContent>
          <div className="px-6 pb-8 pt-4">
            <DrawerTitle className="sr-only">Navigation Menu</DrawerTitle>
            <DrawerDescription className="sr-only">
              Site navigation links
            </DrawerDescription>
            <nav className="flex flex-col gap-6 mt-4">
              <DrawerClose asChild>
                <Link
                  href="/"
                  className={cn(
                    "block px-2 py-1 text-2xl font-medium transition-colors hover:text-foreground",
                    isActive("/") ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {t("home")}
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/services"
                  className={cn(
                    "block px-2 py-1 text-2xl font-medium transition-colors hover:text-foreground",
                    isActive("/services")
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {t("services")}
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/about"
                  className={cn(
                    "block px-2 py-1 text-2xl font-medium transition-colors hover:text-foreground",
                    isActive("/about")
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {t("about")}
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/team"
                  className={cn(
                    "block px-2 py-1 text-2xl font-medium transition-colors hover:text-foreground",
                    isActive("/team")
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {t("team")}
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/contact"
                  className={cn(
                    "block px-2 py-1 text-2xl font-medium transition-colors hover:text-foreground",
                    isActive("/contact")
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {t("getStarted")}
                </Link>
              </DrawerClose>
            </nav>
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  );
}
