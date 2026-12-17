import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Shared button recipes so every CTA across the home page, auth pages, and
// dashboards uses the exact same pill style and hover feel.
export function getPrimaryPillButtonClass(
  size: "sm" | "default" | "lg" = "lg",
  className?: string
) {
  return cn(
    buttonVariants({ size }),
    "rounded-full bg-linear-to-br from-rose-600 to-red-500 px-6 text-white shadow-lg shadow-rose-500/20 transition-all hover:from-rose-500 hover:to-red-400 hover:shadow-rose-500/30",
    className
  )
}

export function getSecondaryPillButtonClass(
  size: "sm" | "default" | "lg" = "lg",
  className?: string
) {
  return cn(
    buttonVariants({ variant: "outline", size }),
    "rounded-full border-border/80 bg-card/80 px-6 text-foreground shadow-sm transition-all hover:border-primary/40 hover:bg-secondary",
    className
  )
}

export const SELECT_FIELD_CLASS =
  "flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background/80 px-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"

export const TEXTAREA_FIELD_CLASS =
  "flex min-h-28 w-full rounded-xl border border-input bg-background/80 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
