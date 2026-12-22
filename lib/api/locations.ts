import {
  DISTRICTS,
  UPAZILAS_BY_DISTRICT,
} from "@/data/bangladesh-locations"
import type { DistrictOption } from "@/types"

// City corporation thanas/areas that bangladesh-geocode omits from its upazila table.
const CITY_CORPORATION_AREAS: Record<string, string[]> = {
  Dhaka: [
    "Adabor",
    "Badda",
    "Banani",
    "Bangshal",
    "Bhashantek",
    "Cantonment",
    "Chawkbazar",
    "Dakshin Khan",
    "Darus Salam",
    "Demra",
    "Dhanmondi",
    "Gendaria",
    "Gulshan",
    "Hazaribagh",
    "Jatrabari",
    "Kadamtali",
    "Kafrul",
    "Kalabagan",
    "Kamrangirchar",
    "Khilgaon",
    "Khilkhet",
    "Kotwali",
    "Lalbagh",
    "Mirpur",
    "Mohammadpur",
    "Motijheel",
    "Mugda",
    "New Market",
    "Pallabi",
    "Paltan",
    "Ramna",
    "Rampura",
    "Sabujbagh",
    "Shah Ali",
    "Shahbagh",
    "Sher-e-Bangla Nagar",
    "Shyampur",
    "Sutrapur",
    "Tejgaon",
    "Turag",
    "Uttar Khan",
    "Uttara",
    "Vatara",
    "Wari",
  ],
  Chattogram: [
    "Akbarshah",
    "Bakalia",
    "Bandar",
    "Bayazid Bostami",
    "Chandgaon",
    "Chawkbazar",
    "Double Mooring",
    "EPZ",
    "Halishahar",
    "Khulshi",
    "Kotwali",
    "Pahartali",
    "Panchlaish",
    "Patenga",
    "Sadarghat",
  ],
  Gazipur: ["Gazipur City Corporation", "Tongi", "Konabari", "Kashimpur"],
  Narayanganj: ["Narayanganj City Corporation", "Siddhirganj", "Fatullah"],
  Cumilla: ["Cumilla City Corporation"],
  Rajshahi: ["Boalia", "Motihar", "Rajpara", "Shah Makhdum"],
  Khulna: ["Daulatpur", "Khalishpur", "Khan Jahan Ali", "Khulna Sadar", "Sonadanga"],
  Sylhet: ["Sylhet City Corporation", "Jalalabad", "Shahporan", "South Surma"],
  Barishal: ["Barishal City Corporation", "Airport", "Bandar", "Kawnia"],
  Rangpur: ["Rangpur City Corporation"],
  Mymensingh: ["Mymensingh City Corporation"],
}

// Small API layer for static location data, kept in lib/api like fixmate so
// pages never import raw data files directly.
export function getDistricts(): DistrictOption[] {
  return DISTRICTS
}

export function getUpazilasByDistrict(districtName: string): string[] {
  const district = DISTRICTS.find((item) => item.name === districtName)
  if (!district) return []

  const upazilas = UPAZILAS_BY_DISTRICT[district.id] ?? []
  const cityAreas = CITY_CORPORATION_AREAS[district.name] ?? []

  return Array.from(new Set([...upazilas, ...cityAreas])).sort((a, b) =>
    a.localeCompare(b),
  )
}
