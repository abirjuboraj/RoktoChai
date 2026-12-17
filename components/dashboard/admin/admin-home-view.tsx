import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"

// Server Component for the admin dashboard home view.
export function AdminHomeView({ userName }: { userName: string }) {
  return (
    <DashboardPagePlaceholder
      title={`Welcome, ${userName}`}
      route="/dashboard"
      allowedRoles="Admin"
      description="Admin overview with 3 statistics cards (total donors, total funding, total blood donation requests) and donation request charts."
    />
  )
}
