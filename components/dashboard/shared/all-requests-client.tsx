"use client"

import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"
import type { UserRole } from "@/types"

export function AllRequestsClient({ role }: { role: UserRole }) {
  const isVolunteer = role === "volunteer"

  return (
    <DashboardPagePlaceholder
      title="All Blood Donation Requests"
      route="/dashboard/all-blood-donation-request"
      allowedRoles={isVolunteer ? "Volunteer" : "Admin"}
      description={
        isVolunteer
          ? "View and filter all blood donation requests and update donation status only."
          : "View, filter, edit, delete, and manage all users' blood donation requests."
      }
    />
  )
}
