import { authFetch } from "@/lib/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

// Server-only reader: fetches the total funding amount.
export async function getFundingTotal(): Promise<number> {
  try {
    const result = (await authFetch(`${API_URL}/api/v1/fundings`)) as {
      total?: number
    }
    return typeof result.total === "number" ? result.total : 0
  } catch {
    return 0
  }
}
