import { notFound, redirect } from "next/navigation"

import { EditRequestClient } from "@/components/dashboard/donor/edit-request-client"
import { getDonationRequestById } from "@/lib/api/donation-requests"
import { requireDashboardRole } from "@/lib/session"

// Server Component: verifies donor role, fetches the existing request, checks
// ownership, and renders the reusable client form for editing.
export default async function EditDonationRequestPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await requireDashboardRole(
    ["donor", "admin"],
    `/dashboard/edit-donation-request/${id}`
  )

  const request = await getDonationRequestById(id)
  if (!request) {
    notFound()
  }

  if (user.role !== "admin" && request.requesterId !== user.id) {
    redirect("/unauthorized")
  }

  return <EditRequestClient request={request} userRole={user.role} />
}
