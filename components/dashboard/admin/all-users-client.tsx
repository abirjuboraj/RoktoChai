"use client"

import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"

export function AllUsersClient() {
  return (
    <DashboardPagePlaceholder
      title="All Users"
      route="/dashboard/all-users"
      allowedRoles="Admin"
      description="Manage all registered users with active/blocked filtering, pagination, block/unblock controls, and role assignment actions."
    />
  )
}
