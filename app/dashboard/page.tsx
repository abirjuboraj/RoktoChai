import { AdminHomeView } from "@/components/dashboard/admin/admin-home-view"
import { DonorHomeView } from "@/components/dashboard/donor/donor-home-view"
import { VolunteerHomeView } from "@/components/dashboard/volunteer/volunteer-home-view"
import { requireDashboardUser } from "@/lib/session"

// Server Component: picks the role-specific home view on the server.
export default async function DashboardHomePage() {
  const user = await requireDashboardUser("/dashboard")

  if (user.role === "admin") {
    return <AdminHomeView userName={user.name} />
  }

  if (user.role === "volunteer") {
    return <VolunteerHomeView userName={user.name} />
  }

  return <DonorHomeView userName={user.name} />
}
