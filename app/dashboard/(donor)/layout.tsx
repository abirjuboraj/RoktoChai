import { requireDashboardRole } from "@/lib/session"

// Server-side guard for all donor-only routes under /dashboard.
export default async function DonorRoutesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireDashboardRole(["donor"], "/dashboard")
  return <>{children}</>
}
