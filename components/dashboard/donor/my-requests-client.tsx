"use client"

import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"

export function MyRequestsClient() {
  return (
    <DashboardPagePlaceholder
      title="My Donation Requests"
      route="/dashboard/my-donation-requests"
      allowedRoles="Donor"
      description="Tabular view of all donation requests created by you, with status filtering (pending, inprogress, done, canceled) and pagination."
    />
  )
}
