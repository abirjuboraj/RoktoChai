import { CreateRequestClient } from "@/components/dashboard/donor/create-request-client"
import { requireDashboardRole } from "@/lib/session"

// Server Component: loads the active user on the server and passes read-only
// requester details to the client form.
export default async function CreateDonationRequestPage() {
  const user = await requireDashboardRole(
    ["donor", "admin", "volunteer"],
    "/dashboard/create-donation-request"
  )

  return <CreateRequestClient user={user} />
}
