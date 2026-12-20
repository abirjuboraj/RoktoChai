"use server"

import { protectedMutation } from "@/lib/server"
import type { FundingCheckoutResult } from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

/**
 * Starts a Stripe Checkout Session for a funding contribution.
 * The amount is validated here and again on the server; identity comes from
 * the JWT server-side, so the browser never sends user details.
 */
export async function initiateFundingPayment(
  amount: number
): Promise<FundingCheckoutResult> {
  if (
    !Number.isFinite(amount) ||
    !Number.isInteger(amount) ||
    amount < 10 ||
    amount > 1_000_000
  ) {
    return {
      success: false,
      message: "Amount must be a whole number of BDT between 10 and 1,000,000",
    }
  }

  const result = (await protectedMutation(
    `${API_URL}/api/v1/fundings/create-checkout-session`,
    "POST",
    { amount }
  )) as {
    success?: boolean
    message?: string
    data?: { url?: string; sessionId?: string }
  }

  return {
    success: result.success === true && typeof result.data?.url === "string",
    message:
      typeof result.message === "string"
        ? result.message
        : "Could not start Stripe checkout",
    url: result.data?.url,
    sessionId: result.data?.sessionId,
  }
}
