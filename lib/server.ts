"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"

import { auth } from "@/lib/auth"

export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() })
})

export const getToken = async (): Promise<string> => {
  const result = await auth.api.getToken({ headers: await headers() })
  if (!result?.token) throw new Error("No auth token available")
  return result.token
}

// Read-side helper for private API calls from Server Components.
export const authFetch = async (api: string) => {
  const token = await getToken()
  const res = await fetch(api, {
    headers: { authorization: `Bearer ${token}` },
  })

  if (res.status === 401) {
    redirect("/login?reason=protected")
  }

  if (res.status === 403) {
    redirect("/unauthorized")
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => null)
    throw new Error(
      errorData?.message ?? `Request failed with status ${res.status}`
    )
  }

  return res.json()
}

// Write-side helper used by server actions. Errors are returned so the client
// can show them with a toast instead of throwing across the boundary.
export const protectedMutation = async (
  api: string,
  method: string,
  data?: unknown
) => {
  const token = await getToken()

  const res = await fetch(api, {
    method,
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: data ? JSON.stringify(data) : null,
  })

  if (res.status === 401) {
    redirect("/login?reason=protected")
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => null)
    return {
      success: false,
      statusCode: res.status,
      message: errorData?.message ?? `Request failed with status ${res.status}`,
    }
  }

  return res.json()
}
