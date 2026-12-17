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
