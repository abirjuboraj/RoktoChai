import { FundingClient } from "@/components/funding/funding-client"
import { getFundings } from "@/lib/api/fundings"
import { requireDashboardUser } from "@/lib/session"

// Server Component: protects the private /funding route and loads the verified
// Stripe funding records (plus the aggregated total) for the table.
export default async function FundingPage() {
  const user = await requireDashboardUser("/funding")
  const { fundings, total } = await getFundings()

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <FundingClient userName={user.name} fundings={fundings} total={total} />
    </main>
  )
}
