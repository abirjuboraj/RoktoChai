import { ProfileClient } from "@/components/dashboard/shared/profile-client"
import { getMyProfile } from "@/lib/api/users"
import { requireDashboardUser } from "@/lib/session"

// Server Component: verifies the signed-in user, fetches their full profile,
// and passes it to the interactive client form.
export default async function ProfilePage() {
  const sessionUser = await requireDashboardUser("/dashboard/profile")
  const profile = (await getMyProfile()) ?? sessionUser

  return <ProfileClient user={profile} />
}
