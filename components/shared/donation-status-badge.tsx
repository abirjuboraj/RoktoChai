import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { DonationStatus } from "@/types"

const STATUS_STYLES: Record<
  DonationStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className:
      "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
  inProgress: {
    label: "In Progress",
    className: "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300",
  },
  done: {
    label: "Done",
    className:
      "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  },
  cancelled: {
    label: "Cancelled",
    className:
      "border-rose-500/30 bg-rose-500/12 text-rose-700 dark:text-rose-300",
  },
}

// Reusable status badge used in donor, admin, and volunteer request tables.
export function DonationStatusBadge({
  status,
  className,
}: {
  status: DonationStatus
  className?: string
}) {
  const style = STATUS_STYLES[status]

  return (
    <Badge
      variant="outline"
      className={cn("font-semibold capitalize", style.className, className)}
    >
      {style.label}
    </Badge>
  )
}
