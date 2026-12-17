import { AllRequestsClient } from "@/components/dashboard/shared/all-requests-client"
import { requireDashboardRole } from "@/lib/session"

export default async function AllBloodDonationRequestPage() {
  const user = await requireDashboardRole(
    ["admin", "volunteer"],
    "/dashboard/all-blood-donation-request"
  )

  return <AllRequestsClient role={user.role} />
}
