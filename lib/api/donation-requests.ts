import { authFetch } from "@/lib/server"
import type { DonationRequest, DonationStatus } from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"


export async function getMyDonationRequests(
  status?: DonationStatus
): Promise<DonationRequest[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : ""
  const result = (await authFetch(
    `${API_URL}/api/v1/donation-requests/mine${query}`
  )) as { data?: DonationRequest[] }

  return Array.isArray(result.data) ? result.data : []
}
