import { redirect } from "next/navigation"

// Use the request-cached session reader so the layout, the page and the API
// helpers share one session lookup instead of resolving it several times.
import { getSession } from "@/lib/server"
import type { DashboardUser, UserRole, UserStatus } from "@/types"

// Server-only helper to read the signed-in user from Better Auth.
// Redirects to /login when no session exists so private routes stay protected
// without flashing or redirecting logged-in users on page reload.
export async function requireDashboardUser(
  callbackURL = "/dashboard"
): Promise<DashboardUser> {
  const session = await getSession()

  if (!session?.user) {
    // `reason` lets the login page explain why the user was sent there.
    redirect(
      `/login?reason=login-required&callbackURL=${encodeURIComponent(callbackURL)}`
    )
  }

  const sessionUser = session.user as {
    id: string
    name: string
    email: string
    image?: string | null
    role?: UserRole
    status?: UserStatus
  }

  return {
    id: sessionUser.id,
    name: sessionUser.name,
    email: sessionUser.email,
    image: sessionUser.image ?? null,
    role: sessionUser.role ?? "donor",
    status: sessionUser.status ?? "active",
  }
}

// Server-only role guard for role-specific dashboard route groups.
export async function requireDashboardRole(
  allowedRoles: UserRole[],
  callbackURL = "/dashboard"
): Promise<DashboardUser> {
  const user = await requireDashboardUser(callbackURL)

  if (!allowedRoles.includes(user.role)) {
    redirect("/unauthorized")
  }

  return user
}
