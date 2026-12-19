import type { BloodGroup, DonationStatusFilter } from "@/types"

// Single source of truth for all eight blood groups used in registration,
// donor search, donation requests, and UI badges.
export const BLOOD_GROUPS: readonly BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const

export const DONATION_STATUS_FILTERS: readonly {
  value: DonationStatusFilter
  label: string
}[] = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "inProgress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "cancelled", label: "Cancelled" },
] as const
