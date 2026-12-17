import { ProfileClient } from "@/components/dashboard/shared/profile-client"
import { requireDashboardUser } from "@/lib/session"

// Server Component: fetches the user on the server and passes it to the client form.
export default async function ProfilePage() {
  const user = await requireDashboardUser("/dashboard/profile")

  return <ProfileClient user={user} />
}
