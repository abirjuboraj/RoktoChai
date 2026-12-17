import { requireDashboardRole } from "@/lib/session"

// Server-side guard for all admin-only routes under /dashboard.
export default async function AdminRoutesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireDashboardRole(["admin"], "/dashboard")
  return <>{children}</>
}
