import { type ReactNode } from "react"

/**
 * Shared next-intl rich-text tag map for highlighting key phrases in brand orange.
 */
export const brandRich = {
  italic: (chunks: ReactNode) => <span className="text-brand">{chunks}</span>,
}
