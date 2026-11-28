"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(buttonVariants({ variant: "outline", size: "icon" }), "shrink-0 transition-colors")}
    >
      <Moon className="hidden h-[1.2rem] w-[1.2rem] dark:block" />
      <Sun className="block h-[1.2rem] w-[1.2rem] dark:hidden" />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
