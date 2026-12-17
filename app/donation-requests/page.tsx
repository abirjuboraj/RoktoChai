import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { PublicRequestsClient } from "@/components/public/public-requests-client"
import { getPublicDonationRequests } from "@/lib/api/donation-requests"

// Server Component: fetches all public pending donation requests and renders
// them with a Card/Table view switcher.
export default async function PublicDonationRequestsPage() {
  const requests = await getPublicDonationRequests()

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <PublicRequestsClient initialRequests={requests} />
      </main>

      <Footer />
    </div>
  )
}
