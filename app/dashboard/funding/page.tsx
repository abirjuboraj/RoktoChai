import { FundingClient } from "@/components/funding/funding-client"
import { getFundings } from "@/lib/api/fundings"
import { requireDashboardUser } from "@/lib/session"

// Server Component: rendered inside the dashboard layout for every role,
// sharing the same funding data and UI as the public /funding page.
export default async function DashboardFundingPage() {
  const user = await requireDashboardUser("/dashboard/funding")
  const { fundings, total } = await getFundings()

  return <FundingClient userName={user.name} fundings={fundings} total={total} />
}
