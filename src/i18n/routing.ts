import { defineRouting } from "next-intl/routing"
import { createNavigation } from "next-intl/navigation"

export const routing = defineRouting({
  locales: ["en", "ar", "ku"],
  defaultLocale: "ku",
})

export const { Link, usePathname, useRouter } = createNavigation(routing)
