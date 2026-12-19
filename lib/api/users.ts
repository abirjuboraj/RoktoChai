import { authFetch } from "@/lib/server"
import type {
  BloodGroup,
  DashboardUser,
  UserProfile,
  UserStatus,
} from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

// Server-only reader: fetches all users (admin only).
export async function getAllUsers(
  status?: UserStatus
): Promise<DashboardUser[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : ""
  const result = (await authFetch(`${API_URL}/api/v1/users${query}`)) as {
    data?: DashboardUser[]
  }

  return Array.isArray(result.data) ? result.data : []
}

// Server-only reader: fetches the signed-in user's full profile.
export async function getMyProfile(): Promise<UserProfile | null> {
  const result = (await authFetch(`${API_URL}/api/v1/users/me`)) as {
    data?: UserProfile
  }

  return result.data ?? null
}

export type DonorSearchResult = {
  _id?: string
  id?: string
  name: string
  email?: string
  image?: string | null
  bloodGroup?: BloodGroup | null
  district?: string | null
  upazila?: string | null
}

// Public reader: searches active donors by blood group, district, and/or upazila.
export async function searchDonors(filters: {
  bloodGroup?: BloodGroup | ""
  district?: string
  upazila?: string
}): Promise<{ success: boolean; message?: string; data: DonorSearchResult[] }> {
  const params = new URLSearchParams()
  if (filters.bloodGroup) params.set("bloodGroup", filters.bloodGroup)
  if (filters.district) params.set("district", filters.district)
  if (filters.upazila) params.set("upazila", filters.upazila)

  const res = await fetch(
    `${API_URL}/api/v1/users/donors?${params.toString()}`,
    { cache: "no-store" }
  )
  const result = (await res.json()) as {
    success?: boolean
    message?: string
    data?: DonorSearchResult[]
  }

  return {
    success: res.ok && result.success !== false,
    message: result.message,
    data: Array.isArray(result.data) ? result.data : [],
  }
}
