"use server"

import { revalidatePath } from "next/cache"

import { protectedMutation } from "@/lib/server"
import type { ApiActionResult, UserStatus } from "@/types"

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
