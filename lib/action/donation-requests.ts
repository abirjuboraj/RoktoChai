"use server"

import { protectedMutation } from "@/lib/server"
import type { ApiActionResult, CreateDonationRequestPayload } from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

export async function createDonationRequest(
  payload: CreateDonationRequestPayload,
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests`,
    "POST",
    payload,
  )

  return {
    success: result.success === true,
    message:
      typeof result.message === "string"
        ? result.message
        : "Could not submit donation request",
  }
}
