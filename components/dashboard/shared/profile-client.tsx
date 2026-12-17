"use client"

import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"
import type { DashboardUser } from "@/types"

export function ProfileClient({ user }: { user: DashboardUser }) {
  return (
    <DashboardPagePlaceholder
      title="My Profile"
      route="/dashboard/profile"
      allowedRoles={`${user.role} • Profile`}
      description={`View and update profile details for ${user.name} (${user.email}) with an edit/save toggle. Email stays read-only.`}
    />
  )
}
