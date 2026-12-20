import { unstable_rethrow } from "next/navigation"

import { authFetch } from "@/lib/server"
import type { DashboardOverview } from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

export type DashboardStats = {
  totalDonors: number
  totalFunding: number
  totalRequests: number
}

const EMPTY_OVERVIEW: DashboardOverview = {
  totalDonors: 0,
  totalFunding: 0,
  totalRequests: 0,
  statusCounts: { pending: 0, inProgress: 0, done: 0, cancelled: 0 },
  charts: { daily: [], weekly: [], monthly: [] },
}

// Single server-only reader for the admin/volunteer home: one JWT, one request,
// one small aggregated payload instead of full user/request collections.
export async function getDashboardOverview(): Promise<DashboardOverview> {
  try {
    const result = (await authFetch(
      `${API_URL}/api/v1/stats/overview`
    )) as {
      success?: boolean
      data?: DashboardOverview
    }

    return result.data ?? EMPTY_OVERVIEW
  } catch (error) {
    unstable_rethrow(error)
    return EMPTY_OVERVIEW
  }
}

// Kept for callers that only need the three counts.
export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const result = (await authFetch(`${API_URL}/api/v1/stats`)) as {
      data?: DashboardStats
    }
    return result.data ?? { totalDonors: 0, totalFunding: 0, totalRequests: 0 }
  } catch (error) {
    unstable_rethrow(error)
    return { totalDonors: 0, totalFunding: 0, totalRequests: 0 }
  }
}
