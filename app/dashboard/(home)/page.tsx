import { AdminHomeView } from "@/components/dashboard/admin/admin-home-view"
import { DonorHomeView } from "@/components/dashboard/donor/donor-home-view"
import { VolunteerHomeView } from "@/components/dashboard/volunteer/volunteer-home-view"
import { getSession } from "@/lib/server"
import { requireDashboardUser } from "@/lib/session"

// Server Component: picks the role-specific home view on the server.
export default async function DashboardHomePage() {
  const user = await requireDashboardUser("/dashboard")
  // Same cached session lookup — used for the donor's saved location.
  const session = await getSession()

  if (user.role === "admin") {
    return <AdminHomeView userName={user.name} />
  }

  if (user.role === "volunteer") {
    return <VolunteerHomeView userName={user.name} />
  }

  return (
    <DonorHomeView
      userId={user.id}
      userName={user.name}
      district={session?.user.district ?? null}
      upazila={session?.user.upazila ?? null}
      bloodGroup={session?.user.bloodGroup ?? null}
    />
  )
}
