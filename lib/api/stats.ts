import { authFetch } from "@/lib/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

export type DashboardStats = {
  totalDonors: number
  totalFunding: number
  totalRequests: number
}

// Server-only reader: fetches platform stats (admin & volunteer).
export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const result = (await authFetch(`${API_URL}/api/v1/stats`)) as {
      data?: DashboardStats
    }
    return (
      result.data ?? {
        totalDonors: 0,
        totalFunding: 0,
        totalRequests: 0,
      }
    )
  } catch {
    return { totalDonors: 0, totalFunding: 0, totalRequests: 0 }
  }
}
