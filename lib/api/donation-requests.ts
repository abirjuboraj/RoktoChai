import { authFetch } from "@/lib/server"
import type { DonationRequest, DonationStatus } from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

// Public reader: fetches all pending donation requests (no auth required).
export async function getPublicDonationRequests(): Promise<DonationRequest[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/donation-requests/public`, {
      cache: "no-store",
    })
    if (!res.ok) return []
    const result = (await res.json()) as { data?: DonationRequest[] }
    return Array.isArray(result.data) ? result.data : []
  } catch {
    return []
  }
}

// Server-only reader: fetches the signed-in donor's own donation requests.
export async function getMyDonationRequests(
  status?: DonationStatus
): Promise<DonationRequest[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : ""
  const result = (await authFetch(
    `${API_URL}/api/v1/donation-requests/mine${query}`
  )) as { data?: DonationRequest[] }

  return Array.isArray(result.data) ? result.data : []
}

// Server-only reader: requests the signed-in user confirmed as a donor.
export async function getDonatedRequests(): Promise<DonationRequest[]> {
  const result = (await authFetch(
    `${API_URL}/api/v1/donation-requests/donated`
  )) as { data?: DonationRequest[] }

  return Array.isArray(result.data) ? result.data : []
}

// Server-only reader: fetches all donation requests (admin & volunteer only).
export async function getAllDonationRequests(
  status?: DonationStatus
): Promise<DonationRequest[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : ""
  const result = (await authFetch(
    `${API_URL}/api/v1/donation-requests/all${query}`
  )) as { data?: DonationRequest[] }

  return Array.isArray(result.data) ? result.data : []
}

// Server-only reader: fetches a single donation request by ID.
export async function getDonationRequestById(
  id: string
): Promise<DonationRequest | null> {
  try {
    const result = (await authFetch(
      `${API_URL}/api/v1/donation-requests/${encodeURIComponent(id)}`
    )) as { data?: DonationRequest }

    return result.data ?? null
  } catch (error) {
    // Re-throw Next.js redirect errors so 401/403 redirects still work.
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: unknown }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error
    }
    return null
  }
}
