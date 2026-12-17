import { AllRequestsClient } from "@/components/dashboard/shared/all-requests-client"
import { getAllDonationRequests } from "@/lib/api/donation-requests"
import { requireDashboardRole } from "@/lib/session"

// Server Component: verifies admin/volunteer role, fetches all donation
// requests, and passes them to the interactive client view.
export default async function AllBloodDonationRequestPage() {
  const user = await requireDashboardRole(
    ["admin", "volunteer"],
    "/dashboard/all-blood-donation-request"
  )

  const requests = await getAllDonationRequests()

  return <AllRequestsClient initialRequests={requests} role={user.role} />
}
