import { unstable_rethrow } from "next/navigation"

import { authFetch } from "@/lib/server"
import type {
  FundingCheckoutStatus,
  FundingRecord,
  FundingVerificationResult,
} from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

type FundingsResponse = {
  success?: boolean
  data?: FundingRecord[]
  total?: number
}

// Server-only reader: all verified fundings plus the aggregated total.
// authFetch may redirect (401/403) — unstable_rethrow keeps that control flow.
export async function getFundings(): Promise<{
  fundings: FundingRecord[]
  total: number
}> {
  try {
    const result = (await authFetch(
      `${API_URL}/api/v1/fundings`
    )) as FundingsResponse

    return {
      fundings: Array.isArray(result.data) ? result.data : [],
      total: typeof result.total === "number" ? result.total : 0,
    }
  } catch (error) {
    unstable_rethrow(error)
    return { fundings: [], total: 0 }
  }
}

// Server-only reader: fetches the total funding amount.
export async function getFundingTotal(): Promise<number> {
  const { total } = await getFundings()
  return total
}

// Guard for the success/cancel pages: confirms the session id is real, belongs
// to the signed-in user, and was created by our funding flow.
export async function getFundingCheckoutStatus(
  sessionId: string
): Promise<FundingCheckoutStatus> {
  const fallback: FundingCheckoutStatus = {
    exists: false,
    owned: false,
    isFundingSession: false,
    paymentStatus: null,
  }

  try {
    const result = (await authFetch(
      `${API_URL}/api/v1/fundings/checkout-status?session_id=${encodeURIComponent(sessionId)}`
    )) as { success?: boolean; data?: FundingCheckoutStatus }

    return result.data ?? fallback
  } catch (error) {
    unstable_rethrow(error)
    return fallback
  }
}

// Verifies a Stripe Checkout Session on the success page. The backend checks
// payment status and JWT ownership, and records the funding idempotently.
export async function verifyStripeSession(
  sessionId: string
): Promise<FundingVerificationResult> {
  try {
    const result = (await authFetch(
      `${API_URL}/api/v1/fundings/verify-session?session_id=${encodeURIComponent(sessionId)}`
    )) as {
      success?: boolean
      message?: string
      data?: FundingVerificationResult
    }

    return {
      paid: result.success === true && result.data?.paid === true,
      funding: result.data?.funding ?? null,
      status: result.data?.status,
      message: result.message,
    }
  } catch (error) {
    unstable_rethrow(error)
    return { paid: false, funding: null }
  }
}
