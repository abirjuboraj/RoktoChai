import { authFetch } from "@/lib/server"
import type { DashboardUser, UserStatus } from "@/types"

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
