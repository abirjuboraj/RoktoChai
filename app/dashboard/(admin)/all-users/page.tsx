import { AllUsersClient } from "@/components/dashboard/admin/all-users-client"
import { getAllUsers } from "@/lib/api/users"
import { requireDashboardRole } from "@/lib/session"

// Server Component: verifies admin role, fetches all users, and passes them
// to the interactive client table.
export default async function AllUsersPage() {
  const currentUser = await requireDashboardRole(
    ["admin"],
    "/dashboard/all-users"
  )
  const users = await getAllUsers()

  return (
    <AllUsersClient
      initialUsers={users}
      currentUserId={currentUser.id}
      currentUserEmail={currentUser.email}
    />
  )
}
