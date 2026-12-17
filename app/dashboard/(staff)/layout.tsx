import { requireDashboardRole } from "@/lib/session"

// Server-side guard for routes shared by admin and volunteer roles.
export default async function StaffRoutesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireDashboardRole(["admin", "volunteer"], "/dashboard")
  return <>{children}</>
}
