import { Droplet } from "lucide-react"

import type { BloodGroup } from "@/types"
import { cn } from "@/lib/utils"

// Reusable blood-type pill for the banner, request cards, search results,
// and dashboard tables.
export function BloodGroupBadge({
  bloodGroup,
  size = "md",
  className,
}: {
  bloodGroup: BloodGroup
  size?: "sm" | "md"
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 font-bold text-primary",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm",
        className
      )}
    >
      <Droplet
        aria-hidden="true"
        className={cn("fill-current", size === "sm" ? "size-3" : "size-3.5")}
      />
      {bloodGroup}
    </span>
  )
}
