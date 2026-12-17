"use server"

import { revalidatePath } from "next/cache"

import { protectedMutation } from "@/lib/server"
import type {
  ApiActionResult,
  UpdateProfilePayload,
  UserRole,
  UserStatus,
} from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

export async function updateUserStatus(
  id: string,
  status: UserStatus
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/users/${encodeURIComponent(id)}/status`,
    "PATCH",
    { status }
  )

  if (result.success === true) {
    revalidatePath("/dashboard/all-users")
  }

  return {
    success: result.success === true,
    message:
      typeof result.message === "string"
        ? result.message
        : "Could not update user status",
  }
}

export async function updateUserRole(
  id: string,
  role: UserRole
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/users/${encodeURIComponent(id)}/role`,
    "PATCH",
    { role }
  )

  if (result.success === true) {
    revalidatePath("/dashboard/all-users")
  }

  return {
    success: result.success === true,
    message:
      typeof result.message === "string"
        ? result.message
        : "Could not update user role",
  }
}

export async function updateMyProfile(
  payload: UpdateProfilePayload
): Promise<ApiActionResult> {
  const result = await protectedMutation(
    `${API_URL}/api/v1/users/me`,
    "PATCH",
    payload
  )

  if (result.success === true) {
    revalidatePath("/", "layout")
    revalidatePath("/dashboard/profile")
    revalidatePath("/dashboard")
  }

  return {
    success: result.success === true,
    message:
      typeof result.message === "string"
        ? result.message
        : "Could not update profile",
  }
}
