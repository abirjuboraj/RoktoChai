import { notFound } from "next/navigation"

import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { RequestDetailsClient } from "@/components/public/request-details-client"
import { getDonationRequestById } from "@/lib/api/donation-requests"
import { requireDashboardUser } from "@/lib/session"

// Server Component: checks the session, loads one request from the Express API,
// then hands the data to the Client Component that renders the details view.
export default async function DonationRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Logged-out visitors go to /login and come back to this page after signing in.
  const currentUser = await requireDashboardUser(`/donation-requests/${id}`)

  const request = await getDonationRequestById(id)
  if (!request) notFound()

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <RequestDetailsClient
          request={request}
          currentUser={{ name: currentUser.name, email: currentUser.email }}
          currentUserId={currentUser.id}
        />
      </main>

      <Footer />
    </div>
  )
}
