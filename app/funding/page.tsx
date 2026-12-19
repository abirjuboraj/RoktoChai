import { FundingClient } from "@/components/funding/funding-client"
import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { requireDashboardUser } from "@/lib/session"

// Server Component: protects the private /funding route and renders the UI.
export default async function FundingPage() {
  const user = await requireDashboardUser("/funding")

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <FundingClient userName={user.name} />
      </main>

      <Footer />
    </div>
  )
}
