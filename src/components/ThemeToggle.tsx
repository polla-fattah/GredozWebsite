"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "size-8 md:size-9 shrink-0 transition-colors"
      )}
    >
      <Moon className="hidden h-4 w-4 dark:block" />
      <Sun className="block h-4 w-4 dark:hidden" />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
