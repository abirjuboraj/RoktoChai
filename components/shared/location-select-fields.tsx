"use client"

import { MapPin } from "lucide-react"

import { Label } from "@/components/ui/label"
import { getDistricts, getUpazilasByDistrict } from "@/lib/api/locations"
import { SELECT_FIELD_CLASS } from "@/lib/styles"
import { cn } from "@/lib/utils"

// Reusable cascading District -> Upazila selects powered by bangladesh-geocode.
export function LocationSelectFields({
  district,
  upazila,
  onDistrictChange,
  onUpazilaChange,
  districtLabel = "District",
  upazilaLabel = "Upazila",
  disabled = false,
}: {
  district: string
  upazila: string
  onDistrictChange: (value: string) => void
  onUpazilaChange: (value: string) => void
  districtLabel?: string
  upazilaLabel?: string
  disabled?: boolean
}) {
  const districts = getDistricts()
  const upazilas = district ? getUpazilasByDistrict(district) : []

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="location-district">{districtLabel}</Label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <select
            id="location-district"
            value={district}
            onChange={(event) => {
              onDistrictChange(event.target.value)
              onUpazilaChange("")
            }}
            className={cn(SELECT_FIELD_CLASS, "pl-9")}
            disabled={disabled}
            required
          >
            <option value="">Select district</option>
            {districts.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="location-upazila">{upazilaLabel}</Label>
        <select
          id="location-upazila"
          value={upazila}
          onChange={(event) => onUpazilaChange(event.target.value)}
          className={SELECT_FIELD_CLASS}
          disabled={disabled || !district}
          required
        >
          <option value="">
            {district ? "Select upazila" : "Select a district first"}
          </option>
          {upazilas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
