import {
  DISTRICTS,
  UPAZILAS_BY_DISTRICT,
} from "@/data/bangladesh-locations"
import type { DistrictOption } from "@/types"

// Small API layer for static location data, kept in lib/api like fixmate so
// pages never import raw data files directly.
export function getDistricts(): DistrictOption[] {
  return DISTRICTS
}

export function getUpazilasByDistrict(districtName: string): string[] {
  const district = DISTRICTS.find((item) => item.name === districtName)
  if (!district) return []

  return [...(UPAZILAS_BY_DISTRICT[district.id] ?? [])].sort((a, b) =>
    a.localeCompare(b),
  )
}
