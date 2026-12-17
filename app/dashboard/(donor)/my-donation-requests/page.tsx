import { MyRequestsClient } from "@/components/dashboard/donor/my-requests-client"
import { getMyDonationRequests } from "@/lib/api/donation-requests"
import { requireDashboardRole } from "@/lib/session"

// Server Component: verifies donor role, fetches the donor's own requests
// with the JWT on the server, and renders the interactive client table.
export default async function MyDonationRequestsPage() {
  await requireDashboardRole(["donor"], "/dashboard/my-donation-requests")

  const requests = await getMyDonationRequests()

  return <MyRequestsClient initialRequests={requests} />
}
