"use server"

import { revalidatePath } from "next/cache"

import { protectedMutation } from "@/lib/server"
import type {
  ApiActionResult,
  CreateDonationRequestPayload,
  UpdateDonationRequestPayload,
} from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

function toActionResult(
  result: { success?: boolean; message?: unknown },
  fallbackMessage: string
): ApiActionResult {
  return {
    success: result.success === true,
    message:
      typeof result.message === "string" ? result.message : fallbackMessage,
  }
}

export async function createDonationRequest(
  payload: CreateDonationRequestPayload
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests`,
    "POST",
    payload
  )

  if (result.success === true) {
    revalidatePath("/dashboard")
    revalidatePath("/dashboard/my-donation-requests")
    revalidatePath("/dashboard/all-blood-donation-request")
  }

  return toActionResult(result, "Could not submit donation request")
}

export async function updateDonationRequest(
  id: string,
  payload: UpdateDonationRequestPayload
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests/${encodeURIComponent(id)}`,
    "PATCH",
    payload
  )

  if (result.success === true) {
    revalidatePath("/dashboard")
    revalidatePath("/dashboard/my-donation-requests")
    revalidatePath("/dashboard/all-blood-donation-request")
    revalidatePath(`/dashboard/edit-donation-request/${id}`)
  }

  return toActionResult(result, "Could not update donation request")
}

// Confirms a donation from the details page. The backend reads the donor
// identity from the JWT, so this action only needs to send the request id.
export async function donateToRequest(
  id: string
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests/${encodeURIComponent(id)}/donate`,
    "PATCH"
  )

  if (result.success === true) {
    revalidatePath(`/donation-requests/${id}`)
    revalidatePath("/donation-requests")
    revalidatePath("/dashboard")
    revalidatePath("/dashboard/my-donation-requests")
    revalidatePath("/dashboard/all-blood-donation-request")
  }

  return toActionResult(result, "Could not confirm your donation")
}

export async function updateDonationRequestStatus(
  id: string,
  status: "done" | "cancelled"
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests/${encodeURIComponent(id)}/status`,
    "PATCH",
    { status }
  )

  if (result.success === true) {
    revalidatePath("/dashboard")
    revalidatePath("/dashboard/my-donation-requests")
    revalidatePath("/dashboard/all-blood-donation-request")
  }

  return toActionResult(result, "Could not update donation status")
}

export async function deleteDonationRequest(
  id: string
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/donation-requests/${encodeURIComponent(id)}`,
    "DELETE"
  )

  if (result.success === true) {
    revalidatePath("/dashboard")
    revalidatePath("/dashboard/my-donation-requests")
    revalidatePath("/dashboard/all-blood-donation-request")
  }

  return toActionResult(result, "Could not delete donation request")
}
