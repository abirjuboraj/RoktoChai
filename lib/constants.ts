import type { BloodGroup } from "@/types"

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
