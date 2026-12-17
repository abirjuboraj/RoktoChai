import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { auth } from "@/lib/auth"
import type { DashboardUser, UserRole, UserStatus } from "@/types"

// Server-side session check ensures reloading any /dashboard/* route keeps
// logged-in users signed in and never flashes or redirects to /login.
export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect("/login?callbackURL=/dashboard")
  }

  const sessionUser = session.user as {
    name: string
    email: string
    image?: string | null
    role?: UserRole
    status?: UserStatus
  }

  const user: DashboardUser = {
    name: sessionUser.name,
    email: sessionUser.email,
    image: sessionUser.image ?? null,
    role: sessionUser.role ?? "donor",
    status: sessionUser.status ?? "active",
  }

  return <DashboardShell user={user}>{children}</DashboardShell>
}
