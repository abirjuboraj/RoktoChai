import { FundingClient } from "@/components/funding/funding-client"
import { requireDashboardUser } from "@/lib/session"

// Server Component: protects the private /funding route and renders the UI.
export default async function FundingPage() {
  const user = await requireDashboardUser("/funding")

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <FundingClient userName={user.name} />
    </main>
  )
}
