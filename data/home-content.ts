import type { BloodGroupCompatibility, HeroHighlight } from "@/types"

// Static content for the homepage banner lives here so components stay clean
// and easy to read.
export const HERO_BANNER_CONTENT = {
  eyebrow: "24/7 Community Blood Network",
  title: "One pint from you can",
  highlight: "save up to three lives.",
  description:
    "RoktoChai connects voluntary blood donors with patients and families across all 64 districts of Bangladesh—making urgent donation requests faster, safer, and easier to answer.",
  primaryCtaLabel: "Join as a donor",
  primaryCtaHref: "/register",
  secondaryCtaLabel: "Search Donors",
} as const

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  { value: "64 Districts", label: "Nationwide coverage" },
  { value: "8 Groups", label: "All blood types supported" },
  { value: "100% Voluntary", label: "Direct donor connection" },
]

export const HERO_BLOOD_GROUPS: BloodGroupCompatibility[] = [
  { group: "A+", label: "Common" },
  { group: "A-", label: "Rare" },
  { group: "B+", label: "Common" },
  { group: "B-", label: "Rare" },
  { group: "AB+", label: "Universal Receiver" },
  { group: "AB-", label: "Rare" },
  { group: "O+", label: "High Demand" },
  { group: "O-", label: "Universal Donor" },
]
